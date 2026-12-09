/* =========================================================
   GAMÉ · Venta confirmada → Meta Conversions API (Purchase)
   Se ejecuta en Vercel. La llama el panel de administrador
   al tocar "Marcar vendido".

   Variables de entorno (Vercel → Settings → Environment Variables):
     SUPABASE_URL          https://xxxx.supabase.co
     SUPABASE_KEY          publishable key (sb_publishable_...) o "anon"
     META_ACCESS_TOKEN     token de la API de conversiones (Events Manager)
     META_PIXEL_ID         opcional; por defecto 982984481239746
     META_TEST_EVENT_CODE  opcional; solo para "Probar eventos"
   ========================================================= */
const crypto = require('crypto');

const GRAPH = 'https://graph.facebook.com/v25.0';
const sha256 = s => crypto.createHash('sha256').update(String(s).trim().toLowerCase()).digest('hex');
const slug = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/* Mismo identificador de producto que usa la tienda (content_ids) */
const contentId = it => it.sku ? String(it.sku) : [it.producto_id, slug(it.version), slug(it.color)].filter(Boolean).join('-');

async function sb(path, { method = 'GET', body, token, prefer } = {}) {
  const url = String(process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = process.env.SUPABASE_KEY || '';
  const headers = { apikey: key, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(url + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const txt = await r.text();
  let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!r.ok) { const e = new Error((data && (data.message || data.error)) || 'Error ' + r.status); e.status = r.status; throw e; }
  return data;
}

async function enviarPurchase(ped) {
  const ras = ped.rastreo || {};
  const token = process.env.META_ACCESS_TOKEN;
  const pixel = String(process.env.META_PIXEL_ID || '982984481239746').replace(/\D/g, '');
  if (!ras.consent) return { enviado: false, estado: 'No enviado: el cliente no aceptó la medición de Meta' };
  if (!token) return { enviado: false, estado: 'No enviado: falta META_ACCESS_TOKEN en Vercel' };

  const user_data = {};
  if (ras.fbp) user_data.fbp = ras.fbp;
  if (ras.fbc) user_data.fbc = ras.fbc;
  if (ras.ua) user_data.client_user_agent = ras.ua;
  if (ras.eid) user_data.external_id = [sha256(ras.eid)];
  if (!user_data.fbp && !user_data.fbc && !user_data.external_id) return { enviado: false, estado: 'No enviado: la cotización no tiene identificadores de Meta' };

  const items = Array.isArray(ped.items) ? ped.items : [];
  const contents = items.map(it => { const c = { id: contentId(it), quantity: Number(it.cantidad) || 1 }; if (it.precio) c.item_price = it.precio; return c; });
  const value = Number(ped.total_venta != null ? ped.total_venta : ped.total) || 0;
  const event = {
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    event_id: 'venta-' + ped.numero,
    action_source: 'website', // el cliente cotizó en la página (con fbp/fbc y user agent); el pago se cierra por WhatsApp
    user_data,
    custom_data: {
      currency: 'CRC', value, order_id: ped.numero, content_type: 'product',
      content_ids: contents.map(c => c.id), contents,
      num_items: contents.reduce((a, c) => a + c.quantity, 0)
    }
  };
  if (ras.url) event.event_source_url = ras.url;

  const payload = { data: [event], access_token: token };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;
  const r = await fetch(`${GRAPH}/${pixel}/events`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('[meta] error', r.status, JSON.stringify(data.error || data)); return { enviado: false, estado: 'Error de Meta: ' + ((data.error && data.error.message) || r.status) }; }
  const fecha = new Date().toLocaleString('es-CR', { timeZone: 'America/Costa_Rica' });
  return { enviado: true, estado: `Enviado a Meta ${fecha}${payload.test_event_code ? ' (evento de prueba)' : ''}`, respuesta: data };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Usá POST' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) return res.status(500).json({ error: 'Faltan SUPABASE_URL y SUPABASE_KEY en Vercel' });
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Iniciá sesión en el panel' });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }

  // Compra de PRUEBA: solo con META_TEST_EVENT_CODE activo. No toca la base de datos
  // (no crea pedidos, no descuenta inventario). Meta la muestra solo en "Probar eventos".
  if (body.prueba) {
    if (!process.env.META_TEST_EVENT_CODE) return res.status(400).json({ error: 'La compra de prueba solo funciona con META_TEST_EVENT_CODE configurado en Vercel' });
    try {
      const adm = await sb('/rest/v1/admins?select=user_id', { token });
      if (!Array.isArray(adm) || !adm.length) return res.status(403).json({ error: 'Solo administradores' });
      const numero = 'PRUEBA-' + Date.now();
      const ped = {
        numero, total: 1000, items: [{ sku: 'PRUEBA-META', cantidad: 1, precio: 1000 }],
        rastreo: { consent: true, eid: 'prueba-panel-game', ua: String(req.headers['user-agent'] || ''), fbp: body.fbp || undefined, url: 'https://game-tienda.vercel.app/' }
      };
      const meta = await enviarPurchase(ped);
      console.log('[compra-prueba]', meta.estado, JSON.stringify(meta.respuesta || {}));
      return res.status(200).json({ ok: true, prueba: true, meta });
    } catch (e) {
      return res.status(e.status === 401 || e.status === 403 ? e.status : 500).json({ error: e.message });
    }
  }
  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Pedido inválido' });

  try {
    let ped;
    if (body.solo_meta) {
      // Reenviar Purchase de una venta ya registrada (Meta descarta duplicados por event_id)
      const rows = await sb(`/rest/v1/pedidos?id=eq.${id}&select=*`, { token });
      ped = rows && rows[0];
      if (!ped) return res.status(404).json({ error: 'Pedido no encontrado' });
      if (ped.estado !== 'vendido') return res.status(400).json({ error: 'El pedido no está vendido' });
    } else {
      // Descuenta inventario y marca vendido. La base de datos verifica que sea administrador.
      const total = body.total === undefined || body.total === null || body.total === '' ? null : Math.max(0, Math.round(Number(body.total)));
      const r = await sb('/rest/v1/rpc/marcar_vendido', { method: 'POST', token, body: { p_id: id, p_total: total, p_forzar: !!body.forzar } });
      if (!r || !r.ok) return res.status(200).json(r || { ok: false });
      ped = r.pedido;
    }
    let meta;
    try { meta = await enviarPurchase(ped); }
    catch (e) { meta = { enviado: false, estado: 'Error al conectar con Meta: ' + e.message }; }
    try { await sb(`/rest/v1/pedidos?id=eq.${id}`, { method: 'PATCH', token, body: { meta_estado: meta.estado }, prefer: 'return=minimal' }); } catch (e) {}
    return res.status(200).json({ ok: true, pedido: Object.assign({}, ped, { meta_estado: meta.estado }), meta });
  } catch (e) {
    const status = e.status === 401 || e.status === 403 ? e.status : (e.status && e.status < 500 ? 400 : 500);
    return res.status(status).json({ error: e.message });
  }
};
