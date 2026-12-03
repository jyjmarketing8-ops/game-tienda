/* =========================================================
   GAMÉ · Aviso por correo de cada cotización nueva
   Se ejecuta en Vercel. La tienda la llama cuando un cliente
   toca "Enviar cotización por WhatsApp".

   Los datos del pedido se leen de la base de datos (no del
   navegador), y cada cotización se avisa una sola vez.

   Variables de entorno (Vercel → Settings → Environment Variables):
     SUPABASE_URL     https://xxxx.supabase.co   (las mismas de api/compra.js)
     SUPABASE_KEY     publishable key (sb_publishable_...)
     RESEND_API_KEY   clave de resend.com (empieza con re_)
     AVISO_CORREO     correo que recibe los avisos (varios: separados por coma)
     AVISO_DE         opcional; remitente. Por defecto "GAMÉ <onboarding@resend.dev>"
   ========================================================= */

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const colones = n => n ? '₡' + Math.round(n).toLocaleString('es-CR') : 'Por confirmar';

async function tomarAviso(numero) {
  const url = String(process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = process.env.SUPABASE_KEY || '';
  const headers = { apikey: key, 'Content-Type': 'application/json' };
  if (/^eyJ/.test(key)) headers.Authorization = 'Bearer ' + key; // clave "anon" antigua
  const r = await fetch(url + '/rest/v1/rpc/tomar_aviso', { method: 'POST', headers, body: JSON.stringify({ p_numero: numero }) });
  if (!r.ok) throw new Error('Supabase ' + r.status + ': ' + (await r.text()).slice(0, 200));
  return r.json();
}

function armarCorreo(ped, sitio) {
  const items = Array.isArray(ped.items) ? ped.items : [];
  const unidades = items.reduce((a, it) => a + (Number(it.cantidad) || 0), 0);
  const fecha = new Date(ped.creado).toLocaleString('es-CR', { timeZone: 'America/Costa_Rica', dateStyle: 'medium', timeStyle: 'short' });
  const hasta = ped.apartado_hasta ? new Date(ped.apartado_hasta).toLocaleTimeString('es-CR', { timeZone: 'America/Costa_Rica', hour: 'numeric', minute: '2-digit' }) : '';
  const apartado = hasta ? `Stock apartado hasta las ${hasta}. Si no la marcás como vendida antes, esas unidades se liberan para otros clientes.` : '';
  const filas = items.map(it => {
    const det = [it.version, it.color].filter(Boolean).join(' · ');
    const sub = it.precio ? colones(it.precio * it.cantidad) : 'Por confirmar';
    return `<tr>
      <td style="padding:8px 0;border-bottom:1px solid #eee"><b>${esc(it.nombre)}</b>${det ? `<br><span style="color:#666">${esc(det)}</span>` : ''}${it.sku ? `<br><span style="color:#999;font-size:12px">SKU ${esc(it.sku)}</span>` : ''}${it.por_confirmar ? '<br><span style="color:#b45309;font-size:12px">Existencias por confirmar</span>' : ''}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${esc(it.cantidad)}</td>
      <td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right;white-space:nowrap">${sub}</td></tr>`;
  }).join('');
  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;color:#161616">
    <h2 style="margin:0 0 4px">Nueva cotización ${esc(ped.numero)}</h2>
    <p style="margin:0 0 16px;color:#666">${esc(fecha)} · ${unidades} ${unidades === 1 ? 'unidad' : 'unidades'}${ped.entrega ? ' · ' + esc(ped.entrega) : ''}</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr style="color:#666;font-size:12px;text-align:left"><th style="padding-bottom:6px">Producto</th><th style="padding:0 8px 6px">Cant.</th><th style="padding-bottom:6px;text-align:right">Subtotal</th></tr>
      ${filas}
      <tr><td colspan="2" style="padding-top:10px"><b>Total</b></td><td style="padding-top:10px;text-align:right"><b>${colones(ped.total)}</b></td></tr>
    </table>
    ${apartado ? `<p style="margin:16px 0 0;padding:10px 12px;background:#fff6e0;border-radius:8px;color:#8a5a00">${esc(apartado)}</p>` : ''}
    <p style="margin:20px 0 0;color:#444">El cliente fue enviado a WhatsApp con este mismo número de cotización.
    Cuando cierres la venta, marcala como vendida en el panel${sitio ? `: <a href="${esc(sitio)}/admin">${esc(sitio)}/admin</a>` : '.'}</p>
  </div>`;
  const texto = [`Nueva cotización ${ped.numero}`, fecha + (ped.entrega ? ' · ' + ped.entrega : ''), '',
    ...items.map(it => `${it.cantidad} × ${it.nombre}${[it.version, it.color].filter(Boolean).length ? ' (' + [it.version, it.color].filter(Boolean).join(', ') + ')' : ''} — ${it.precio ? colones(it.precio * it.cantidad) : 'Por confirmar'}`),
    '', 'Total: ' + colones(ped.total)].concat(apartado ? ['', apartado] : []).join('\n');
  return { asunto: `Nueva cotización ${ped.numero} · ${colones(ped.total)}`, html, texto };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Usá POST' });
  const falta = ['SUPABASE_URL', 'SUPABASE_KEY', 'RESEND_API_KEY', 'AVISO_CORREO'].filter(k => !process.env[k]);
  if (falta.length) return res.status(500).json({ error: 'Faltan en Vercel: ' + falta.join(', ') });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const numero = String(body.numero || '');
  if (!/^GM-\d{6}-\d{4,}$/.test(numero)) return res.status(400).json({ error: 'Número inválido' });

  try {
    const ped = await tomarAviso(numero);
    if (!ped) return res.status(200).json({ ok: true, enviado: false, motivo: 'Ya avisada o no encontrada' });
    const sitio = req.headers.host ? 'https://' + req.headers.host : '';
    const { asunto, html, texto } = armarCorreo(ped, sitio);
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.AVISO_DE || 'GAMÉ <onboarding@resend.dev>',
        to: process.env.AVISO_CORREO.split(',').map(s => s.trim()).filter(Boolean),
        subject: asunto, html, text: texto
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) { console.error('Resend', r.status, data); return res.status(502).json({ error: 'Resend: ' + (data.message || r.status) }); }
    return res.status(200).json({ ok: true, enviado: true, id: data.id });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
};
