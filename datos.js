/* =========================================================
   GAMÉ · Datos compartidos (tienda, página de gracias y panel)
   - Conexión con Supabase (si está configurada en config.js)
   - Carga del catálogo, con respaldo en catalogo.js
   - Carrito guardado en el navegador
   ========================================================= */
(function () {
  var CFG = window.GAME_CONFIG || {};
  var SB = CFG.supabase || {};
  var BASE = String(SB.url || '').trim().replace(/\/+$/, '');
  var KEY = String(SB.clave || '').trim();
  var configured = !!(BASE && KEY);

  function headers(token, extra) {
    var h = { apikey: KEY };
    if (token) h.Authorization = 'Bearer ' + token;
    else if (/^eyJ/.test(KEY)) h.Authorization = 'Bearer ' + KEY; // clave "anon" antigua
    return Object.assign(h, extra || {});
  }
  async function req(path, o) {
    o = o || {};
    if (!configured) throw new Error('Supabase no está configurado en config.js');
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, o.timeout || 15000);
    var isBlob = typeof Blob !== 'undefined' && o.body instanceof Blob;
    var hx = Object.assign(o.body !== undefined && !isBlob ? { 'Content-Type': 'application/json' } : {}, o.headers || {});
    try {
      var r = await fetch(BASE + path, {
        method: o.method || 'GET',
        headers: headers(o.token, hx),
        body: o.body === undefined ? undefined : (isBlob ? o.body : JSON.stringify(o.body)),
        signal: ctl.signal
      });
      var txt = await r.text(), data = null;
      try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
      if (!r.ok) {
        var msg = data && typeof data === 'object' ? (data.message || data.error_description || data.msg || data.error) : data;
        var err = new Error(msg || ('Error ' + r.status)); err.status = r.status; err.data = data; throw err;
      }
      return data;
    } catch (e) {
      if (e.name === 'AbortError') { var te = new Error('La conexión tardó demasiado. Revisá tu internet e intentá de nuevo.'); te.status = 0; throw te; }
      throw e;
    } finally { clearTimeout(t); }
  }
  var DB = {
    configured: configured, url: BASE, key: KEY, req: req,
    rest: function (path, o) { return req('/rest/v1/' + path, o); },
    rpc: function (fn, args, o) { return req('/rest/v1/rpc/' + fn, Object.assign({ method: 'POST', body: args || {} }, o)); },
    publicUrl: function (path) { return BASE + '/storage/v1/object/public/fotos/' + path.split('/').map(encodeURIComponent).join('/'); }
  };

  /* ---------- Precios, stock y referencias ---------- */
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function descuentoDe(v) { var d = Math.round(Number(v && v.descuento) || 0); return Math.max(0, Math.min(90, d)); }
  function precioLista(v) { var p = Number(v && v.precio); return p > 0 ? Math.round(p) : 0; }
  function precioFinal(v) { var p = precioLista(v), d = descuentoDe(v); return p && d ? Math.round(p * (100 - d) / 100) : p; }
  function sinDato(x) { return x === undefined || x === null || x === ''; }
  /* Máximo que se puede poner en el carrito: lo que hay en stock;
     si la disponibilidad está "por confirmar", hasta 10 unidades. */
  function maximo(v) { return sinDato(v.existencias) ? 10 : Math.max(0, Math.floor(Number(v.existencias) || 0)); }
  function contentId(pid, v) { return v.sku ? String(v.sku) : [pid, slug(v.version), slug(v.color)].filter(Boolean).join('-'); }
  function ref(pid, v) { return v._vid ? 'v' + v._vid : 'c:' + contentId(pid, v); }

  /* ---------- Catálogo ---------- */
  function aCatalogo(cats, prods, marcas, apartados) {
    /* Unidades apartadas 2 horas por cotizaciones de otros clientes:
       se restan de lo que se ofrece en la tienda (las existencias reales no cambian). */
    var ap = {};
    (apartados || []).forEach(function (a) { ap[a.variante_id] = a; });
    return {
      fuente: 'supabase',
      marcas: (marcas || []).map(function (m) { return { id: m.id, nombre: m.nombre, logo: m.logo || '' }; }),
      categorias: (cats || []).map(function (c) { return { id: c.id, nombre: c.nombre }; }),
      productos: (prods || []).map(function (p) {
        var vs = (p.variantes || []).slice().sort(function (a, b) { return (a.orden - b.orden) || (a.id - b.id); });
        return {
          id: p.id, marca: p.marca || '', categoria: p.categoria || '', modelo: p.modelo, subtitulo: p.subtitulo || '',
          secciones: p.secciones || [], detalles: p.detalles || [],
          variantes: vs.map(function (v) {
            var a = ap[v.id], apart = a && v.existencias !== null && v.existencias !== undefined ? Math.min(a.cantidad, Math.max(0, v.existencias)) : 0;
            return { _vid: v.id, version: v.version || '', modelo: v.modelo || '', subtitulo: v.subtitulo || '', color: v.color || '',
              muestra: v.muestra || '', sku: v.sku || '', precio: v.precio, descuento: v.descuento || 0,
              existencias: apart ? v.existencias - apart : v.existencias, _apartadas: apart, _libera: apart ? a.libera : null,
              fotos: v.fotos || [], detalles: v.detalles || [] };
          })
        };
      }).filter(function (p) { return p.variantes.length; })
    };
  }
  /* Textos y contacto editados en el panel (sección Tienda) */
  var AJ_KEYS = ['whatsapp', 'instagram', 'correo', 'ubicacion', 'horario', 'envio', 'retiro', 'entregas', 'garantias', 'devoluciones'];
  function aplicarAjustes(d) {
    if (!d || typeof d !== 'object') return;
    var C = window.GAME_CONFIG = window.GAME_CONFIG || {};
    AJ_KEYS.forEach(function (k) { if (typeof d[k] === 'string') C[k] = d[k]; });
    if (typeof d.portadaTexto === 'string' && d.portadaTexto) { C.portada = C.portada || {}; C.portada.texto = d.portadaTexto; }
    if (Array.isArray(d.destacados)) C.destacados = d.destacados.filter(Boolean);
  }
  var cache = null;
  function cargarCatalogo() {
    if (cache) return cache;
    var local = Object.assign({ fuente: 'archivo' }, window.GAME_CATALOGO || { categorias: [], productos: [] });
    // Vista previa: tusitio.com/?vista=archivo muestra catalogo.js sin tocar la base de datos
    var previa = /[?&]vista=archivo\b/.test(location.search);
    if (!configured || previa) return (cache = Promise.resolve(local));
    return (cache = Promise.all([
      DB.rest('categorias?select=id,nombre&order=orden,nombre', { timeout: 8000 }),
      DB.rest('productos?select=id,marca,categoria,modelo,subtitulo,secciones,detalles,orden,variantes(id,orden,version,modelo,subtitulo,color,muestra,sku,precio,descuento,existencias,fotos,detalles)&order=orden,modelo', { timeout: 8000 }),
      DB.rest('marcas?select=id,nombre,logo&order=orden,nombre', { timeout: 8000 }),
      DB.rest('ajustes?select=datos&id=eq.1', { timeout: 8000 }).catch(function () { return null; }),
      DB.rpc('stock_apartado', {}, { timeout: 8000 }).catch(function () { return []; })
    ]).then(function (r) {
      if (r[3] && r[3][0]) aplicarAjustes(r[3][0].datos);
      if (!r[1] || !r[1].length) { console.warn('[GAMÉ] La base de datos está vacía; se usa catalogo.js'); return local; }
      return aCatalogo(r[0], r[1], r[2], r[4]);
    }).catch(function (e) {
      console.warn('[GAMÉ] No se pudo leer la base de datos; se usa catalogo.js', e);
      return local;
    }));
  }

  /* ---------- Carrito ---------- */
  var CK = 'game-carrito';
  var Carrito = {
    leer: function () {
      try {
        var a = JSON.parse(localStorage.getItem(CK) || '[]');
        return Array.isArray(a) ? a.filter(function (x) { return x && x.ref && x.key && x.qty > 0; }) : [];
      } catch (e) { return []; }
    },
    guardar: function (items) {
      try { localStorage.setItem(CK, JSON.stringify(items)); } catch (e) {}
      window.dispatchEvent(new CustomEvent('game-carrito'));
    },
    vaciar: function () { this.guardar([]); }
  };

  /* ---------- Cotización ---------- */
  function numeroLocal() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return 'GM-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  /* lineas: [{ vid, cantidad, ... }]. Devuelve { ok, numero, guardada, errores? } */
  async function crearCotizacion(lineas, entrega, rastreo) {
    var todasConId = lineas.every(function (l) { return l.vid; });
    if (!configured || !todasConId) return { ok: true, numero: numeroLocal(), guardada: false };
    var r = await DB.rpc('crear_cotizacion', {
      p_items: lineas.map(function (l) { return { variante_id: l.vid, cantidad: l.cantidad }; }),
      p_entrega: entrega || null,
      p_rastreo: rastreo || { consent: false }
    }, { timeout: 15000 });
    return Object.assign({ guardada: !!(r && r.ok) }, r);
  }

  window.GameDatos = {
    db: DB, slug: slug, descuentoDe: descuentoDe, precioLista: precioLista, precioFinal: precioFinal,
    maximo: maximo, contentId: contentId, ref: ref, cargarCatalogo: cargarCatalogo, aCatalogo: aCatalogo,
    carrito: Carrito, crearCotizacion: crearCotizacion
  };
})();
