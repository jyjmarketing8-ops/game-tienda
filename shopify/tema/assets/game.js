/* =========================================================
   GAMÉ · Tienda en Shopify
   1) Presentación: colores y orden   2) Puente con los productos y el
   carrito de Shopify   3) Código de la tienda (el mismo de la página original)
   ========================================================= */
(function () {
/* Colores de los circulitos, por nombre de color. Para uno nuevo, agregá "Nombre": "#hex". */
var COLORES = {
 "Negro": "#1c1c1e",
 "Azul suave / azul oscuro": "#8fa9bd",
 "Gris (Pelican / Vetiver)": "#9a9c98",
 "Verde (Mallard)": "#3f5a4c",
 "Gris (Pond Gray)": "#8e979a",
 "Caqui (Deep Khaki)": "#6e6a4f",
 "Azul oscuro (Darkest Blue)": "#2b3442",
 "Verde (Soft Green)": "#7d8c6a",
 "Café (Nutria)": "#a98c45",
 "Beige (Gentle Beige)": "#d6c9b2",
 "Gris oscuro (Dark Shadow)": "#3e4245",
 "Taupe (Tinted Taupe)": "#8a7d72",
 "Gris pizarra (Dark Slate)": "#4f6071",
 "Verde (Quiet Green)": "#6f7d6b",
 "Arena (Soft Sand)": "#cbbd9f",
 "Café (Nuanced Brown)": "#7a5e48",
 "Gris / caqui (Pelican / Faded Khaki)": "#a8a593",
 "Azul / gris pizarra (Pond / Dark Slate)": "#5b6d78",
 "Azul medio (Mid Blue)": "#3e6c9c",
 "Verde (Hazy Green)": "#8a9a86",
 "Gris (Vetiver Gray)": "#8b8f86",
 "Negro con dorado PVD": "#1c1c1e",
 "Marigold": "#e9a23b",
 "Soft Pink": "#efc3c9",
 "Morado": "#6c4f8c",
 "Maroon": "#6b1f2a",
 "Kings XK7 Camo": "#8a8064",
 "Teal con cobre PVD": "#1d7377",
 "Dorado": "#d4a937",
 "Neon Splatter": "#f4f1ea",
 "Olive Drab": "#5a5a3b",
 "Navy": "#22304f",
 "Seafoam": "#8fcfbf",
 "Shocking Pink": "#e0368a",
 "UV Black Leopard": "#3a3536",
 "Gold Leopard": "#c9a050",
 "Negro con cobre PVD": "#2b2420",
 "Blanco": "#f1f0ec",
 "Olive Drab / Earth": "#6b6847",
 "Gris / negro": "#6b6b6b",
 "Mossy Oak Bottomland": "#6f5d42",
 "Charcoal": "#3a3b3d",
 "Coyote / Foliage": "#8a7457",
 "Azul / gris": "#3e6aa8",
 "Vintage Camo": "#6f6a4e",
 "Maya Festival": "#a0473a",
 "Aztec": "#a0473a",
 "Smoke": "#4a4a4a",
 "Arena": "#c8b48f",
 "Olive": "#5d6046",
 "Ocean": "#2f6f8f",
 "Naranja": "#e86a2b",
 "Amarillo": "#f2c230",
 "Azul marino": "#1f2d4a",
 "Vino": "#7a2433",
 "Azul / Amarillo": "#2f6f8f",
 "Rosado / Gris": "#d98ea0",
 "Azul": "#2f6f8f",
 "Índigo": "#33407a",
 "Caramel": "#b0814f",
 "Verde": "#4f6b3a"
};
/* Excepciones: "producto|color" */
var COLORES_PRODUCTO = {
 "thule-enroute-12l|Negro": "#232323",
 "thule-enroute-21l|Negro": "#232323",
 "thule-chasm-26l|Negro": "#232323",
 "thule-paramount-27l|Café (Nutria)": "#8a6a43",
 "thule-paramount-27l|Negro": "#232323",
 "thule-indago-23l|Negro": "#232323",
 "thule-lithos-16l|Negro": "#232323",
 "thule-vital-3l|Negro": "#232323",
 "thule-roundtrip-bike-duffel-55l|Negro": "#232323",
 "thule-paramount-crossbody-2l|Negro": "#232323",
 "thule-subterra-2-toiletry|Gris (Vetiver Gray)": "#5d5c58",
 "thule-subterra-2-toiletry|Gris pizarra (Dark Slate)": "#3c4752",
 "thule-subterra-2-toiletry|Negro": "#232323",
 "thule-subterra-2-powershuttle-medium|Negro": "#232323",
 "thule-subterra-2-powershuttle-small|Negro": "#232323",
 "thule-aion|Negro": "#232323",
 "yukon-cepillos|Azul / gris": "#5b7a99",
 "kop-chair-comfort|Azul marino": "#22304f"
};
/* Orden del catálogo y de los colores. Lo que no esté acá aparece al final. */
var ORDEN = {"thule-enroute-12l": ["|Negro", "|Azul suave / azul oscuro"],
 "thule-enroute-21l": ["|Negro", "|Gris (Pelican / Vetiver)", "|Verde (Mallard)"],
 "thule-chasm-26l": ["|Negro", "|Gris (Pond Gray)", "|Caqui (Deep Khaki)", "|Azul oscuro (Darkest Blue)"],
 "thule-paramount-27l": ["|Verde (Soft Green)", "|Café (Nutria)", "|Beige (Gentle Beige)", "|Negro"],
 "thule-subterra-25l": ["|Gris oscuro (Dark Shadow)"],
 "thule-indago-23l": ["|Taupe (Tinted Taupe)", "|Gris pizarra (Dark Slate)", "|Verde (Quiet Green)", "|Arena (Soft Sand)", "|Negro"],
 "thule-lithos-16l": ["|Negro", "|Verde (Quiet Green)", "|Café (Nuanced Brown)", "|Gris / caqui (Pelican / Faded Khaki)", "|Azul / gris pizarra (Pond / Dark Slate)"],
 "thule-vital-3l": ["|Negro"],
 "thule-roundtrip-bike-duffel-55l": ["|Negro", "|Azul medio (Mid Blue)", "|Caqui (Deep Khaki)", "|Verde (Hazy Green)"],
 "thule-paramount-crossbody-2l": ["|Negro", "|Verde (Soft Green)", "|Beige (Gentle Beige)"],
 "thule-subterra-2-sling-3l": ["|Gris pizarra (Dark Slate)"],
 "thule-subterra-2-toiletry": ["|Gris (Vetiver Gray)", "|Gris pizarra (Dark Slate)", "|Negro"],
 "thule-subterra-2-powershuttle-medium": ["|Gris pizarra (Dark Slate)", "|Negro", "|Gris (Vetiver Gray)"],
 "thule-subterra-2-powershuttle-small": ["|Negro", "|Gris pizarra (Dark Slate)", "|Gris (Vetiver Gray)"],
 "thule-chasm-small-gear-cube-3l": ["|Gris (Pond Gray)", "|Caqui (Deep Khaki)"],
 "thule-aion": ["28 L|Negro", "28 L|Gris pizarra (Dark Slate)", "28 L|Café (Nutria)", "40 L|Negro", "40 L|Gris pizarra (Dark Slate)", "40 L|Café (Nutria)"],
 "thule-surf-pads-wide-20": ["20\" (51 cm)|", "30\" (76 cm)|"],
 "thule-strap-275": ["|Negro"],
 "thule-espumas-genericas": ["|"],
 "yukon-freedom-tumbler-20oz": ["|Negro con dorado PVD", "|Marigold", "|Soft Pink", "|Morado"],
 "yukon-freedom-tumbler-30oz": ["|Maroon", "|Kings XK7 Camo"],
 "yukon-double-pint-32oz": ["|Teal con cobre PVD"],
 "yukon-fit-forty-40oz": ["|Negro con dorado PVD", "|Dorado", "|Neon Splatter"],
 "yukon-freedom-mug-16oz": ["|Olive Drab", "|Negro", "|Navy"],
 "yukon-freedom-wine-10oz": ["|Maroon", "|Seafoam"],
 "yukon-fiesta-cup": ["|Navy", "|Shocking Pink", "|Neon Splatter"],
 "yukon-drink-cooler-4en1": ["|Neon Splatter", "|Negro", "|UV Black Leopard", "|Gold Leopard"],
 "yukon-highliner-flask-9oz": ["|Negro", "|Olive Drab", "|Negro con cobre PVD"],
 "yukon-surge-32oz": ["|Blanco", "|Neon Splatter", "|Navy", "|UV Black Leopard", "|Negro"],
 "yukon-botella-24oz": ["|Dorado", "|Blanco", "|Shocking Pink", "|Negro"],
 "yukon-botella-ninos-16oz": ["|Navy"],
 "yukon-lunch-box-cooler": ["|Olive Drab / Earth", "|Gris / negro", "|Navy"],
 "yukon-30-can-tech-cooler": ["|Mossy Oak Bottomland"],
 "yukon-cooler-bucket-20": ["|Charcoal"],
 "yukon-alpha-backpack": ["|Coyote / Foliage", "|Negro"],
 "yukon-overwatch-sling": ["|Coyote / Foliage"],
 "yukon-camp-chair": ["|Azul / gris", "|Vintage Camo"],
 "yukon-sherpa-blanket": ["|Maya Festival"],
 "yukon-pour-over": ["|Olive Drab"],
 "yukon-charcoal-starter": ["|"],
 "yukon-neck-gaiter": ["|Aztec", "|Olive Drab", "|Otro diseño"],
 "yukon-arm-sleeves": ["|Colores surtidos"],
 "yukon-dog-bowl-64oz": ["|Olive Drab"],
 "yukon-repuestos-vasos": ["Agarradera 20 oz|Negro", "Agarradera 30 oz|Negro", "Tapa 20 oz|Smoke", "Tapa 16 · 30 · 32 oz|Smoke"],
 "yukon-cepillos": ["|Azul / gris"],
 "yukon-parches": ["|"],
 "yukon-grabado-laser": ["|"],
 "kop-tactical-box-105l": ["|Negro", "|Arena"],
 "kop-tactical-box-95l": ["|Negro", "|Olive", "|Arena"],
 "kop-tactical-box-lid-pockets": ["|"],
 "kop-durika-45qt": ["|Ocean", "|Naranja", "|Arena", "|Amarillo", "|Azul marino"],
 "kop-durika-20qt": ["|Naranja", "|Amarillo"],
 "kop-durika-slim-20qt": ["|Ocean", "|Naranja"],
 "kop-kamuk-70qt": ["|Amarillo"],
 "kop-chair-comfort": ["|Negro", "|Vino", "|Azul marino"],
 "kop-chair-vortex": ["|Negro", "|Olive"],
 "kop-chair-terra": ["|"],
 "kop-firebox": ["Carbón|", "Gas butano|"],
 "kop-cook-set": ["2 personas|", "4 personas|"],
 "kop-camping-fan-eolic": ["|"],
 "kop-ditkevi-table": ["|Negro"],
 "kop-hammock": ["|Azul / Amarillo", "|Rosado / Gris"],
 "kop-inflatable-pillow": ["|Azul"],
 "kop-golf-umbrella": ["|Amarillo", "|Azul"],
 "kop-nomadic-vacuum-backpack": ["|Índigo"],
 "kop-chirripo-hardshell": ["|Caramel"],
 "kop-irazu-tent": ["|Azul"],
 "kop-awning-ss": ["|"],
 "kop-hydro-go-36l": ["|Negro", "|Verde", "|Arena"],
 "kop-cover-front-seat": ["|Negro"],
 "pioneer-ts-f1034r": ["|Negro"],
 "focal-acx-100": ["|Negro"],
 "focal-ase-130": ["|Negro"]};
/* Nombre y frase propios de una versión */
var VERSIONES = {
 "thule-aion": {
  "28 L": {
   "modelo": "Thule Aion 28L",
   "subtitulo": "Mochila expandible de 28 L para días activos y escapadas de fin de semana"
  },
  "40 L": {
   "modelo": "Thule Aion 40L"
  }
 }
};

  var CFG = window.GAME_CONFIG = window.GAME_CONFIG || {};
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  var MARCAS = { 'yukon-outfitters': 'yukon' };
  var marcaId = function (n) { var s = slug(n); return MARCAS[s] || s; };
  var norm = function (s) { return String(s || '').trim().toLowerCase(); };

  /* La descripción de Shopify se separa en frase, secciones y tabla de datos.
     Formato: una frase en negrita, títulos (Título 3), párrafos, listas y tablas. */
  function leerDescripcion(html, valores) {
    var r = { subtitulo: '', secciones: [], detalles: [], porValor: {} };
    if (!html) return r;
    var doc = new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html'), nodos = [].slice.call(doc.body.firstChild.children);
    var suelto = doc.body.firstChild;
    if (!nodos.length) { if (suelto.textContent.trim()) r.secciones.push({ titulo: '', html: suelto.innerHTML }); return r; }
    var p0 = nodos[0], b0 = p0 && p0.tagName === 'P' && p0.children.length === 1 && /^(STRONG|B)$/.test(p0.children[0].tagName) ? p0.children[0] : null;
    if (b0 && b0.textContent.trim() === p0.textContent.trim()) { r.subtitulo = b0.textContent.trim(); nodos.shift(); }
    var grupos = [], g = null;
    nodos.forEach(function (n) {
      if (/^H[1-6]$/.test(n.tagName)) { g = { titulo: n.textContent.trim(), nodos: [] }; grupos.push(g); }
      else { if (!g) { g = { titulo: '', nodos: [] }; grupos.push(g); } g.nodos.push(n); }
    });
    grupos.forEach(function (g) {
      var resto = [];
      g.nodos.forEach(function (n) {
        var t = n.tagName === 'TABLE' ? n : n.querySelector('table');
        if (!t) { if (n.textContent.trim() || n.querySelector('img,iframe,video')) resto.push(n); return; }
        var filas = [].slice.call(t.querySelectorAll('tr')).map(function (tr) { return [].slice.call(tr.children).map(function (c) { return c.textContent.trim(); }); }).filter(function (f) { return f.length > 1 && f[0]; });
        var v = valores[norm(g.titulo)];
        if (v) r.porValor[norm(g.titulo)] = filas; else r.detalles = r.detalles.concat(filas);
      });
      if (!resto.length) return;
      var s = { titulo: g.titulo }, simple = resto.every(function (n) { return n.tagName === 'UL' || (n.tagName === 'P' && !n.querySelector('a,img,strong,b,em')); });
      if (!simple) s.html = resto.map(function (n) { return n.outerHTML; }).join('');
      else {
        s.texto = resto.filter(function (n) { return n.tagName === 'P'; }).map(function (n) { n.querySelectorAll('br').forEach(function (b) { b.replaceWith('\n'); }); return n.textContent.trim(); }).join('\n\n');
        s.lista = [].concat.apply([], resto.filter(function (n) { return n.tagName === 'UL'; }).map(function (n) {
          return [].slice.call(n.children).map(function (li) {
            var b = li.firstElementChild, t = li.textContent.trim();
            if (b && /^(STRONG|B)$/.test(b.tagName) && t.indexOf(b.textContent.trim()) === 0 && t !== b.textContent.trim()) return [b.textContent.trim().replace(/\s*:$/, ''), t.slice(b.textContent.trim().length).replace(/^\s*:?\s*/, '')];
            return t;
          });
        }));
      }
      r.secciones.push(s);
    });
    return r;
  }

  /* Fotos de cada color: la foto de la variante y las que tienen el mismo texto alternativo,
     o las que le siguen sin texto, hasta la foto de la variante siguiente. */
  function fotosDe(p, v, principales) {
    var fs = p.fotos;
    if (!fs.length) return [];
    if (!v.foto) return p.variantes.length === 1 ? fs.map(function (f) { return f.src; }) : [];
    var i = fs.findIndex(function (f) { return f.id === v.foto; }); if (i < 0) return [];
    var alt = norm(fs[i].alt), out = [fs[i].src];
    fs.forEach(function (f, k) { if (k !== i && alt && norm(f.alt) === alt) out.push(f.src); });
    if (out.length === 1) for (var k = i + 1; k < fs.length && !principales[fs[k].id] && (!fs[k].alt || !alt); k++) out.push(fs[k].src);
    return out;
  }

  function aCatalogo(D) {
    var claves = Object.keys(ORDEN), cats = [], marcas = [];
    var pos = function (a, x) { var i = a.indexOf(x); return i < 0 ? 9999 : i; };
    var productos = (D.productos || []).map(function (p) {
      var iv = -1, ic = -1;
      p.opciones.forEach(function (o, i) { if (/^(colou?r|dise[ñn]o)$/i.test(o)) ic = i; else if (iv < 0 && !(o === 'Title' && p.opciones.length === 1)) iv = i; });
      var valores = {}, principales = {}, m = marcaId(p.marca), c = slug(p.tipo);
      p.variantes.forEach(function (v) { v.valores.forEach(function (x) { valores[norm(x)] = 1; }); if (v.foto) principales[v.foto] = 1; });
      var d = leerDescripcion(p.descripcion, valores), VP = CFG.videosProducto || {}, pv = VERSIONES[p.id] || {};
      if (p.marca && !marcas.some(function (x) { return x.id === m; })) marcas.push({ id: m, nombre: p.marca, logo: (CFG.logos || {})[m] || '' });
      if (p.tipo && !cats.some(function (x) { return x.id === c; })) cats.push({ id: c, nombre: p.tipo });
      var vs = p.variantes.map(function (v) {
        var color = ic >= 0 ? v.valores[ic] : '', ver = iv >= 0 ? v.valores[iv] : '';
        if (color === 'Default Title') color = ''; if (ver === 'Default Title') ver = '';
        var lista = v.antes > v.precio ? v.antes : v.precio, x = pv[ver] || {};
        /* Sin control de inventario, o con venta permitida sin existencias: "Disponibilidad por confirmar" */
        var libre = !v.controla || (v.sigue && v.cantidad <= 0);
        var precio = v.precio / 100, stock = !precio && p.consultar ? 1 : libre ? null : Math.max(0, v.cantidad);
        var hex = v.muestra || COLORES_PRODUCTO[p.id + '|' + color] || COLORES[color] || '';
        var fotos = fotosDe(p, v, principales);
        return { _vid: v.id, version: ver, modelo: x.modelo || '', subtitulo: x.subtitulo || '', color: color, muestra: hex, sku: v.sku || '',
          precio: lista / 100 || null, final: precio, descuento: lista > v.precio ? Math.round((1 - v.precio / lista) * 100) : 0,
          existencias: stock, _apartadas: 0, _libera: null, fotos: fotos.concat(VP[p.id] || [], VP[p.id + '|' + color] || []),
          detalles: (d.porValor[norm(ver)] || []).concat(d.porValor[norm(color)] || []) };
      });
      var ov = ORDEN[p.id];
      if (ov) vs = vs.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return (pos(ov, a[0].version + '|' + a[0].color) - pos(ov, b[0].version + '|' + b[0].color)) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
      return { id: p.id, marca: p.marca ? m : '', categoria: p.tipo ? c : '', modelo: p.nombre, subtitulo: d.subtitulo, secciones: d.secciones, detalles: d.detalles, variantes: vs };
    });
    var OC = ['mochilas', 'bolsos', 'organizadores', 'vasos-y-botellas', 'hieleras', 'sillas', 'camping', 'cocina-y-parrillas', 'cajas-tacticas', 'techo-y-vehiculo', 'proteccion-solar', 'accesorios', 'parlantes'];
    var OM = ['thule', 'yukon', 'kop', 'pioneer', 'focal'];
    cats.sort(function (a, b) { return pos(OC, a.id) - pos(OC, b.id); }); marcas.sort(function (a, b) { return pos(OM, a.id) - pos(OM, b.id); });
    productos = productos.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return (pos(claves, a[0].id) - pos(claves, b[0].id)) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
    return { fuente: 'shopify', marcas: marcas, categorias: cats, productos: productos };
  }

  /* ---------- Precios y referencias ---------- */
  function descuentoDe(v) { return Number(v && v.descuento) || 0; }
  function precioLista(v) { return Math.round(Number(v && v.precio) || 0); }
  function precioFinal(v) { return Math.round(Number(v && v.final) || 0); }
  function maximo(v) { return v.existencias === null || v.existencias === undefined ? 10 : Math.max(0, Math.floor(Number(v.existencias) || 0)); }
  function contentId(pid, v) { return v.sku ? String(v.sku) : [pid, slug(v.version), slug(v.color)].filter(Boolean).join('-'); }
  function ref(pid, v) { return 'v' + v._vid; }

  /* ---------- Carrito de Shopify ---------- */
  var items = (CFG.carrito || []).map(function (x) { return { ref: 'v' + x.vid, vid: x.vid, key: x.key, qty: x.qty }; });
  var cola = Promise.resolve(), pendientes = 0;
  function avisar() { window.dispatchEvent(new CustomEvent('game-carrito')); }
  function api(ruta, datos) {
    return fetch('/cart/' + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(datos) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.description || j.message || 'Error ' + r.status); e.status = r.status; throw e; } return j; });
    });
  }
  function traer() {
    return fetch('/cart.js', { headers: { Accept: 'application/json' } }).then(function (r) { return r.json(); }).then(function (c) {
      if (pendientes > 1) return;
      var por = {};
      (c.items || []).forEach(function (x) { var k = 'v' + x.variant_id; if (por[k]) por[k].qty += x.quantity; else por[k] = { ref: k, vid: x.variant_id, key: x.handle, qty: x.quantity }; });
      items = Object.keys(por).map(function (k) { return por[k]; });
      avisar();
    });
  }
  function encolar(f) {
    pendientes++;
    cola = cola.then(f).catch(function (e) {
      console.warn('[GAMÉ] carrito', e);
      return traer().catch(function () {}).then(function () { window.dispatchEvent(new CustomEvent('game-carrito-aviso', { detail: e.status === 422 ? 'Ajustamos tu carrito a lo que hay disponible.' : 'No pudimos actualizar el carrito. Revisá tu conexión.' })); });
    }).then(function () { pendientes--; });
    return cola;
  }
  var Carrito = {
    leer: function () { return items.map(function (x) { return Object.assign({}, x); }); },
    guardar: function (nuevo) {
      var antes = {}, mas = [], cambios = {}, hay = false;
      items.forEach(function (x) { antes[x.ref] = x.qty; });
      nuevo.forEach(function (x) { var d = x.qty - (antes[x.ref] || 0); if (d > 0) mas.push({ id: x.vid, quantity: d }); else if (d < 0) { cambios[x.vid] = x.qty; hay = true; } delete antes[x.ref]; });
      Object.keys(antes).forEach(function (k) { cambios[k.slice(1)] = 0; hay = true; });
      items = nuevo.map(function (x) { return Object.assign({}, x); });
      if (mas.length) encolar(function () { return api('add.js', { items: mas }); });
      if (hay) encolar(function () { return api('update.js', { updates: cambios }); });
      avisar();
    },
    recargar: traer,
    /* Espera los cambios pendientes, confirma el carrito real y guarda la entrega elegida */
    listo: function (entrega) {
      return cola.then(function () { return api('update.js', { attributes: { Entrega: entrega } }); }).then(function (c) { if (!c || !c.item_count) throw new Error('carrito vacío'); return c; });
    }
  };
  window.GameDatos = {
    slug: slug, descuentoDe: descuentoDe, precioLista: precioLista, precioFinal: precioFinal, maximo: maximo, contentId: contentId, ref: ref, carrito: Carrito,
    cargarCatalogo: function () { return Promise.resolve(aCatalogo(window.GAME_PRODUCTOS || { productos: [] })); }
  };
  traer().catch(function () {});
})();

GameDatos.cargarCatalogo().then(CAT => {
const CFG = window.GAME_CONFIG || {};
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paras = t => String(t || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map(s => `<p>${esc(s).replace(/\n/g, '<br>')}</p>`).join('');
const fmt = n => { n = Number(n); return n > 0 ? '₡' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : ''; };
const plain = s => s.replace(/ /g, ' ');
const isVideo = s => /\.(mp4|webm|mov)(\?|$)/i.test(String(s));
const ICON_BAG = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M18 12a6 6 0 0 1 12 0"/><rect x="10" y="12" width="28" height="30" rx="8"/><rect x="16" y="28" width="16" height="9" rx="3"/></svg>';
const ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/></svg>';
const ICON_ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>';
const ICON_TRUCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>';
const ICON_STORE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5"/></svg>';
const shipHtml = () => (CFG.envio ? `<li class="main">${ICON_TRUCK}<span>${esc(CFG.envio)}</span></li>` : '') + (CFG.retiro ? `<li class="alt">${ICON_STORE}<span>${esc(CFG.retiro)}</span></li>` : '');
const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
const CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const ICON_ADD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8h13l-1 12.5h-11z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M12 11.5v5M9.5 14h5"/></svg>';
const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const GD = window.GameDatos;
const finalOf = v => GD.precioFinal(v), dOf = v => GD.precioLista(v) ? GD.descuentoDe(v) : 0;
const priceHtml = v => {
  const list = GD.precioLista(v), d = dOf(v);
  if (!list) return '<span class="ask">Precio a consultar</span>';
  return d ? `${fmt(finalOf(v))}<s aria-label="Precio anterior ${fmt(list)}">${fmt(list)}</s><span class="pct-off">-${d}%</span>` : fmt(list);
};
const placeholder = txt => `<div class="ph-empty">${ICON_BAG}<span>${esc(txt)}</span></div>`;
/* Logos de marca como máscara CSS (se pueden colorear y animar) */
const LOGO_AR = {};
const cssUrl = src => String(src).replace(/["'()\\\s]/g, c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'));
const logoAttrs = src => `data-logo="${esc(src)}" style="--logo:url('${esc(cssUrl(src))}');--ar:${LOGO_AR[src] || 3}"`;
function measureLogo(src) {
  if (!src || LOGO_AR[src] !== undefined) return;
  LOGO_AR[src] = 0;
  const im = new Image();
  im.onload = () => {
    LOGO_AR[src] = +(im.naturalWidth / im.naturalHeight).toFixed(3) || 3;
    document.querySelectorAll('[data-logo]').forEach(el => { if (el.dataset.logo === src) el.style.setProperty('--ar', LOGO_AR[src]); });
  };
  im.src = src;
}
/* Producto sin foto: tarjeta con el logo de su marca */
const brandPh = (p, txt) => {
  const b = p && p.marca ? brandOf(p.marca) : null;
  if (!b || !b.logo) return placeholder(txt);
  measureLogo(b.logo);
  return `<div class="ph-brand b-${esc(String(b.id).replace(/[^a-z0-9-]/gi, ''))}"><span class="bc-ridge" aria-hidden="true">${RIDGE}</span><i ${logoAttrs(b.logo)}></i>${txt ? `<span>${esc(txt)}</span>` : ''}</div>`;
};
const ICON_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const RIDGE = ['M0 120 L0 70 L60 38 L110 62 L170 20 L230 58 L290 30 L350 66 L400 44 L400 120Z', 'M0 120 L0 88 L50 66 L120 92 L180 58 L250 90 L320 62 L400 86 L400 120Z']
  .map(d => `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`).join('');
const BASE_TITLE = document.title;

/* ---------- Datos ---------- */
const stockOf = v => (v.existencias === undefined || v.existencias === null || v.existencias === '') ? 'consultar' : (Number(v.existencias) > 0 ? 'disponible' : 'agotado');
const notOut = v => stockOf(v) !== 'agotado';
/* Sin unidades libres porque otro cliente las tiene apartadas (cotización de menos de 2 horas) */
const isHeld = v => stockOf(v) === 'agotado' && v._apartadas > 0;
const outTxt = v => isHeld(v) ? 'Apartado' : 'Agotado';
const horaCR = t => { try { return new Date(t).toLocaleTimeString('es-CR', { timeZone: 'America/Costa_Rica', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };
const RANK = { disponible: 0, consultar: 1, agotado: 2 };
const nameOf = (p, v) => (v && v.modelo) || p.modelo;
const versionsOf = p => [...new Set(p.variantes.map(v => v.version || ''))].filter(Boolean);
const products = (Array.isArray(CAT.productos) ? CAT.productos : [])
  .filter(p => p && p.id && p.modelo && Array.isArray(p.variantes) && p.variantes.length)
  .map((p, i) => {
    const state = p.variantes.map(stockOf).sort((a, b) => RANK[a] - RANK[b])[0];
    return Object.assign({}, p, { _i: i, _key: String(p.id).toLowerCase().replace(/[^a-z0-9-]+/g, '-'), _state: state });
  });
const catDefs = Array.isArray(CAT.categorias) ? CAT.categorias : [];
const brandDefs = Array.isArray(CAT.marcas) ? CAT.marcas : [];
const brandOf = id => brandDefs.find(b => b.id === id) || (id ? { id, nombre: id.charAt(0).toUpperCase() + id.slice(1), logo: '' } : null);
const brandName = id => (brandOf(id) || {}).nombre || '';
const usedBrands = [...new Set(products.map(p => p.marca || '').filter(Boolean))]
  .sort((a, b) => { const ia = brandDefs.findIndex(x => x.id === a), ib = brandDefs.findIndex(x => x.id === b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
const multiBrand = usedBrands.length > 1;
const catName = id => (catDefs.find(c => c.id === id) || {}).nombre || (id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Otros');
const usedCats = [...new Set(products.map(p => p.categoria || ''))]
  .sort((a, b) => { const ia = catDefs.findIndex(c => c.id === a), ib = catDefs.findIndex(c => c.id === b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
const mediaOf = (p, v) => ((v && v.fotos && v.fotos.length) ? v.fotos : (p.fotos || [])).filter(Boolean);
const posterOfVideo = src => (CFG.posters || {})[src] || '';
const firstImg = (p, v) => { const m = mediaOf(p, v); return m.find(s => !isVideo(s)) || posterOfVideo(m.find(isVideo) || ''); };
const detailsOf = (p, v) => {
  const rows = [], idx = {};
  const add = list => (list || []).forEach(d => {
    const k = Array.isArray(d) ? d[0] : d && d.etiqueta, val = Array.isArray(d) ? d[1] : d && d.valor;
    if (!k || val === undefined || val === null || val === '') return;
    if (k in idx) rows[idx[k]][1] = val; else { idx[k] = rows.length; rows.push([k, val]); }
  });
  add(p.detalles); add(v && v.detalles);
  return rows;
};
function waNumber() {
  let d = String(CFG.whatsapp || '').replace(/\D/g, '');
  if (d.length === 8) d = '506' + d;
  return d.length >= 10 && d.length <= 15 ? d : '';
}
const waLink = msg => `https://wa.me/${waNumber()}?text=${encodeURIComponent(msg)}`;
function msgOrder(p, v) {
  let s = `¡Hola, GAMÉ! Me interesa ${nameOf(p, v)}`;
  if (v.color) s += `, color ${v.color}`;
  if (v.sku) s += `, código ${v.sku}`;
  const pr = plain(fmt(finalOf(v)));
  if (pr) s += `, que vi en ${pr}`;
  return s + (pr ? '. ¿Me confirman disponibilidad y opciones de entrega?' : '. ¿Me confirman precio, disponibilidad y opciones de entrega?');
}
function msgRestock(p, v) {
  let s = `¡Hola, GAMÉ! Vi que ${nameOf(p, v)}`;
  if (v.color) s += `, color ${v.color},`;
  if (isHeld(v)) return s + ' está apartado por otro cliente. ¿Me avisan si se libera?';
  return s + ' está agotado. ¿Tienen fecha de reposición?';
}

/* ---------- Meta Pixel: datos de productos ---------- */
const PX = window.GamePixel || { track() { return false; }, custom() { return false; }, currency: 'CRC', enabled() { return false; } };
const slug = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const contentId = (p, v) => v.sku ? String(v.sku) : [p._key, slug(v.version), slug(v.color)].filter(Boolean).join('-');
function pxProduct(p, v, qty) {
  const q = qty || 1, id = contentId(p, v), price = finalOf(v);
  const o = { content_ids: [id], content_name: nameOf(p, v), content_type: 'product', content_category: p.categoria ? catName(p.categoria) : 'Otros', contents: [{ id, quantity: q }], currency: PX.currency };
  if (price) { o.value = price * q; o.contents[0].item_price = price; }
  if (v.color) o.variant = v.color;
  if (p.marca) o.brand = brandName(p.marca);
  o.stock_status = stockOf(v);
  return o;
}

/* ---------- Catálogo ---------- */
const state = { cat: 'todo', only: false, marca: 'todas' };
try { const s = JSON.parse(sessionStorage.getItem('game-filtros') || 'null'); if (s) { state.cat = s.cat || 'todo'; state.only = !!s.only; state.marca = s.marca || 'todas'; } } catch (e) {}
if (CFG.filtro) { state.cat = CFG.filtro.cat || 'todo'; state.marca = CFG.filtro.marca || 'todas'; state.only = false; }
if (state.marca !== 'todas' && !usedBrands.includes(state.marca)) state.marca = 'todas';
const inBrand = p => state.marca === 'todas' || (p.marca || '') === state.marca;
const catsNow = () => usedCats.filter(c => products.some(p => inBrand(p) && (p.categoria || '') === c));
if (state.cat !== 'todo' && !catsNow().includes(state.cat)) state.cat = 'todo';
const saveState = () => { try { sessionStorage.setItem('game-filtros', JSON.stringify(state)); } catch (e) {} };
const grid = $('grid'), chips = $('chips'), onlyAvail = $('onlyAvail');
onlyAvail.checked = state.only;

const io = ('IntersectionObserver' in window) ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }) : null;
function reveal(root) { (root || document).querySelectorAll('.rv:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }
const sel = new Map();
const scoreOf = (p, x) => RANK[stockOf(x)] * 2 + (firstImg(p, x) ? 0 : 1);
const bestIdx = (p, list) => list.reduce((b, i) => scoreOf(p, p.variantes[i]) < scoreOf(p, p.variantes[b]) ? i : b, list[0]);
const defaultIdx = p => bestIdx(p, p.variantes.map((_, i) => i));
const selIdx = p => sel.has(p._key) ? sel.get(p._key) : defaultIdx(p);
const hexOf = x => /^#[0-9a-f]{3,8}$/i.test(x.muestra || '') ? x.muestra : '';
const ST_TXT = { disponible: 'Disponible', consultar: 'Por confirmar', agotado: 'Agotado' };
function colorGroups(p) {
  const order = [], map = new Map();
  p.variantes.forEach((x, i) => { const c = x.color || ''; if (!map.has(c)) { map.set(c, []); order.push(c); } map.get(c).push(i); });
  return order.map(c => ({ color: c, idx: map.get(c) }));
}
function waAttrs(p, v, where) { return `data-wa="${where}" data-key="${p._key}" data-vi="${p.variantes.indexOf(v)}"`; }
function ctaFor(p, v, small) {
  const out = stockOf(v) === 'agotado';
  if (!out && finalOf(v)) {
    const full = 'Agregar al carrito: ' + nameOf(p, v) + (v.color ? ', ' + v.color : '');
    return `<button type="button" class="btn btn-dark add sm" data-add="${p._key}" data-vi="${p.variantes.indexOf(v)}" aria-label="${esc(full)}">${ICON_ADD}Agregar</button>`;
  }
  if (!waNumber()) return '';
  const label = small ? 'Consultar' : (out ? 'Consultar reposición' : 'Consultar precio');
  const full = (out ? 'Consultar reposición por WhatsApp: ' : 'Pedir por WhatsApp: ') + nameOf(p, v) + (v.color ? ', ' + v.color : '');
  return `<a class="btn wa${out ? ' wa-out' : ''}${small ? ' sm' : ''}" href="${waLink(out ? msgRestock(p, v) : msgOrder(p, v))}" target="_blank" rel="noopener" ${waAttrs(p, v, small ? 'tarjeta' : 'barra_fija')} aria-label="${esc(full)}">${ICON_CHAT}${label}</a>`;
}
function cardInner(p) {
  const i = selIdx(p), v = p.variantes[i], st = stockOf(v);
  const imgs = mediaOf(p, v).filter(s => !isVideo(s));
  const src = imgs[0] || p.variantes.map(x => firstImg(p, x)).find(Boolean);
  const alt = nameOf(p, v) + (v.color ? ', color ' + v.color : '');
  const ph = src ? `<img class="im1" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-ph="Foto no encontrada">${imgs[1] ? `<img class="im2" src="${esc(imgs[1])}" alt="" loading="lazy">` : ''}` : brandPh(p, 'Foto próximamente');
  const groups = colorGroups(p), vers = versionsOf(p);
  const sw = groups.length > 1 ? `<div class="csw" role="group" aria-label="Colores de ${esc(p.modelo)}">${groups.map(g => {
      const rep = g.idx.includes(i) ? i : bestIdx(p, g.idx), x = p.variantes[rep], hex = hexOf(x);
      const out = g.idx.every(k => stockOf(p.variantes[k]) === 'agotado');
      const lbl = (g.color || 'Opción') + (out ? ', agotado' : '');
      return `<button type="button" class="cs${out ? ' off' : ''}" data-cv="${rep}" aria-pressed="${g.idx.includes(i)}" aria-label="${esc(lbl)}" title="${esc(lbl)}"><i${hex ? ` style="background:${hex}"` : ''}></i></button>`;
    }).join('')}</div>` : '';
  const cat = [multiBrand ? brandName(p.marca) : '', p.categoria ? catName(p.categoria) : '', vers.length > 1 ? vers.join(' · ') : ''].filter(Boolean).join(' · ');
  return `<a class="card-link" href="#p-${p._key}" data-open tabindex="-1" aria-hidden="true"><div class="ph${imgs[1] ? ' has2' : ''}">${ph}${st === 'agotado' ? `<span class="tag out">${outTxt(v)}</span>` : ''}${st !== 'agotado' && dOf(v) ? `<span class="tag sale">-${dOf(v)}%</span>` : ''}${p.demo ? '<span class="badge">Demostración</span>' : ''}</div></a>
    <div class="meta">
      ${cat ? `<p class="c-cat">${esc(cat)}</p>` : ''}
      <h3><a href="#p-${p._key}" data-open>${esc(p.modelo)}</a></h3>
      ${sw}
      <p class="c-sel">${v.color ? `${esc(v.color)} · ` : ''}<span class="s-${st}">${st === 'agotado' ? outTxt(v) : ST_TXT[st]}</span></p>
      <p class="price">${priceHtml(v)}</p>
      ${ctaFor(p, v, true)}
    </div>`;
}
function card(p, n) { return `<li class="card rv${stockOf(p.variantes[selIdx(p)]) === 'agotado' ? ' is-out' : ''}" data-key="${p._key}" style="--d:${n % 4}">${cardInner(p)}</li>`; }
function refreshCard(key, focusSel, swap) {
  const li = grid.querySelector(`li[data-key="${key}"]`), p = products.find(x => x._key === key);
  if (!li || !p) return;
  li.innerHTML = cardInner(p);
  li.classList.toggle('is-out', stockOf(p.variantes[selIdx(p)]) === 'agotado');
  if (swap) { const ph = li.querySelector('.ph'); if (ph) ph.classList.add('swap'); }
  if (focusSel) { const b = li.querySelector(focusSel); if (b) b.focus({ preventScroll: true }); }
}
/* Sección "Nuestras marcas" */
function renderBrandCards() {
  const sec = $('marcas'), box = $('brandCards');
  const list = usedBrands.map(id => brandOf(id)).filter(b => b && b.logo);
  sec.hidden = list.length < 2;
  if (sec.hidden) return;
  box.innerHTML = list.map((b, i) => {
    const ps = products.filter(p => p.marca === b.id);
    const cats = [...new Set(ps.map(p => p.categoria).filter(Boolean))].sort((a, c) => ps.filter(p => p.categoria === c).length - ps.filter(p => p.categoria === a).length).slice(0, 3).map(catName);
    measureLogo(b.logo);
    return `<li class="bc bc-${esc(String(b.id).replace(/[^a-z0-9-]/gi, ''))}" style="--i:${i}">
      <a href="#marca-${esc(b.id)}" aria-label="Ver productos ${esc(b.nombre)}">
        <span class="bc-ridge" aria-hidden="true">${RIDGE}</span>
        <span class="bc-logo" role="img" aria-label="${esc(b.nombre)}" ${logoAttrs(b.logo)}></span>
        <span class="bc-meta"><span><b>${ps.length} ${ps.length === 1 ? 'producto' : 'productos'}</b><small>${esc(cats.join(' · '))}</small></span><span class="bc-go">${ICON_ARROW}</span></span>
      </a></li>`;
  }).join('');
  const cards = box.querySelectorAll('.bc');
  box.addEventListener('animationend', e => { if (e.animationName === 'whip') e.target.closest('.bc').classList.add('done'); });
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: 0.25 });
    cards.forEach(c => o.observe(c));
  } else cards.forEach(c => c.classList.add('in'));
  // Parallax suave de las montañas con el cursor
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    box.addEventListener('pointermove', e => {
      const a = e.target.closest('.bc a'); if (!a) return;
      const r = a.getBoundingClientRect();
      a.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    });
    box.addEventListener('pointerout', e => { const a = e.target.closest('.bc a'); if (a && !a.contains(e.relatedTarget)) a.style.setProperty('--mx', 0); });
  }
}
/* Videos "En acción": el video centrado se reproduce solo (sin sonido) y pasa al siguiente al terminar */
function renderReel() {
  const sec = $('videos'), box = $('reel');
  const list = (Array.isArray(CFG.videos) ? CFG.videos : []).filter(x => x && x.src);
  sec.hidden = !list.length;
  if (!list.length) return;
  const ICON_MUTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
  const ICON_SOUND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  sec.querySelectorAll('[data-reel]').forEach(b => { b.innerHTML = b.dataset.reel < 0 ? CHEV_L : CHEV_R; });
  const posterOf = posterOfVideo;
  box.innerHTML = list.map((x, i) => {
    const p = x.producto ? products.find(q => q.id === x.producto) : null, poster = x.poster || posterOf(x.src);
    return `<li class="vr" style="--i:${i};--ar:${x.ancho ? x.ancho : '9/16'}" data-i="${i}">
      <video muted playsinline preload="none" src="${esc(x.src)}"${poster ? ` poster="${esc(poster)}"` : ''} aria-label="${esc(x.titulo || 'Video')}"></video>
      <button type="button" class="vr-snd" aria-label="Activar sonido" aria-pressed="false">${ICON_MUTE}</button>
      <span class="vr-bar" aria-hidden="true"><i></i></span>
      <div class="vr-cap">${x.titulo ? `<b>${esc(x.titulo)}</b>` : ''}${p ? `<a class="vr-go" href="#p-${p._key}">Ver producto${ICON_ARROW}</a>` : ''}</div>
    </li>`;
  }).join('');
  const items = [...box.children], vids = items.map(li => li.querySelector('video'));
  // Ancho según el formato real de cada video (vertical u horizontal)
  vids.forEach((v, i) => {
    const set = () => { if (v.videoWidth) items[i].style.setProperty('--ar', (v.videoWidth / v.videoHeight).toFixed(4)); };
    v.addEventListener('loadedmetadata', set);
    const pi = new Image(); pi.onload = () => { if (!v.videoWidth && pi.naturalWidth) items[i].style.setProperty('--ar', (pi.naturalWidth / pi.naturalHeight).toFixed(4)); }; if (v.poster) pi.src = v.poster;
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = -1, visible = false, userAt = 0;
  const center = () => {
    const mid = box.getBoundingClientRect().left + box.clientWidth / 2;
    let best = 0, bd = Infinity;
    items.forEach((li, i) => { const r = li.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    // Al inicio y al final del carrusel manda el borde
    if (box.scrollLeft < 8) best = 0;
    else if (box.scrollLeft + box.clientWidth >= box.scrollWidth - 8) best = items.length - 1;
    return best;
  };
  function activate(i) {
    if (i === cur) { if (visible && vids[i].paused && !reduce) vids[i].play().catch(() => {}); return; }
    cur = i;
    items.forEach((li, k) => {
      li.classList.toggle('on', k === i);
      const v = vids[k];
      if (k === i) { if (v.preload !== 'auto') { v.preload = 'auto'; } if (visible && !reduce) v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    });
    // Precarga el siguiente
    const nx = vids[i + 1]; if (nx && nx.preload === 'none') nx.preload = 'metadata';
  }
  function go(i, smooth) {
    i = (i + items.length) % items.length;
    const li = items[i], pad = parseFloat(getComputedStyle(box).scrollPaddingLeft) || 0;
    box.scrollTo({ left: li.offsetLeft - pad, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    activate(i);
  }
  let t = 0;
  box.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => activate(center()), 120); }, { passive: true });
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => box.addEventListener(ev, () => { userAt = Date.now(); }, { passive: true }));
  vids.forEach((v, i) => {
    v.addEventListener('timeupdate', () => { if (v.duration) items[i].style.setProperty('--p', (v.currentTime / v.duration).toFixed(3)); });
    v.addEventListener('ended', () => {
      if (i !== cur) return;
      // Si la persona está mirando con sonido o tocó el carrusel hace poco, repite; si no, pasa al siguiente
      if (!v.muted || Date.now() - userAt < 4000) { v.currentTime = 0; v.play().catch(() => {}); }
      else go(i + 1, true);
    });
    v.addEventListener('click', () => { if (i !== cur) return go(i, true); v.paused ? v.play().catch(() => {}) : v.pause(); });
  });
  box.addEventListener('click', e => {
    const b = e.target.closest('.vr-snd'); if (!b) return;
    const i = Number(b.closest('.vr').dataset.i), v = vids[i], on = v.muted;
    vids.forEach((x, k) => { x.muted = true; const bb = items[k].querySelector('.vr-snd'); bb.innerHTML = ICON_MUTE; bb.setAttribute('aria-pressed', 'false'); bb.setAttribute('aria-label', 'Activar sonido'); });
    v.muted = !on; b.innerHTML = on ? ICON_SOUND : ICON_MUTE; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Silenciar' : 'Activar sonido');
    if (i !== cur) go(i, true); else if (v.paused) v.play().catch(() => {});
    if (on) PX.custom('VerVideo', { content_name: (list[i] || {}).titulo || '' });
  });
  sec.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (b) { userAt = Date.now(); go(cur + Number(b.dataset.reel), true); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { box.classList.add('in'); activate(cur < 0 ? 0 : cur); }
      else vids.forEach(v => { if (!v.paused) v.pause(); });
    }, { threshold: 0.35 }).observe(box);
  } else { box.classList.add('in'); visible = true; activate(0); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) vids.forEach(v => v.pause()); else if (visible && cur >= 0 && !reduce) vids[cur].play().catch(() => {}); });
}
function renderBrands() {
  const box = $('brands');
  box.hidden = !multiBrand;
  if (!multiBrand) return;
  box.innerHTML = `<button type="button" class="mk all" data-brand="todas" aria-pressed="${state.marca === 'todas'}" aria-label="Todas las marcas">Todas</button>` +
    usedBrands.map(id => { const b = brandOf(id); return `<button type="button" class="mk" data-brand="${esc(id)}" aria-pressed="${state.marca === id}" aria-label="${esc(b.nombre)}" title="${esc(b.nombre)}">${b.logo ? `<img src="${esc(b.logo)}" alt="">` : esc(b.nombre)}</button>`; }).join('');
  box.querySelectorAll('img').forEach(im => { const f = () => im.classList.toggle('tall', im.naturalWidth / im.naturalHeight < 2); if (im.complete) f(); else im.addEventListener('load', f); });
}
function setBrand(id, track) {
  if (id !== 'todas' && !usedBrands.includes(id)) id = 'todas';
  if (id === state.marca) return false;
  state.marca = id;
  if (state.cat !== 'todo' && !catsNow().includes(state.cat)) state.cat = 'todo';
  saveState(); renderBrands(); renderChips(); renderGrid();
  if (track) pxFilter('marca', id === 'todas' ? 'todas' : brandName(id));
  return true;
}
function renderChips() {
  const cats = catsNow();
  chips.hidden = cats.length < 2;
  if (chips.hidden) { chips.innerHTML = ''; return; }
  chips.innerHTML = [['todo', 'Todo'], ...cats.map(c => [c, catName(c)])]
    .map(([id, name]) => `<button type="button" class="chip" data-cat="${esc(id)}" aria-pressed="${state.cat === id}">${esc(name)}</button>`).join('');
}
function renderGrid() {
  const list = products
    .filter(p => inBrand(p) && (state.cat === 'todo' || (p.categoria || '') === state.cat) && (!state.only || p._state !== 'agotado'))
    .sort((a, b) => (RANK[a._state] - RANK[b._state]) || (a._i - b._i));
  grid.innerHTML = list.map((p, n) => card(p, n)).join('');
  reveal(grid);
  $('empty').hidden = list.length > 0;
  $('count').textContent = list.length === 1 ? '1 producto' : `${list.length} productos`;
}
$('brands').addEventListener('click', e => { const b = e.target.closest('[data-brand]'); if (b) setBrand(b.dataset.brand, true); });
chips.addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b || b.dataset.cat === state.cat) return;
  state.cat = b.dataset.cat; saveState(); renderChips(); renderGrid();
  pxFilter('categoria', state.cat === 'todo' ? 'todo' : catName(state.cat));
  if (state.cat !== 'todo') PX.custom('CategoryView', { content_category: catName(state.cat), content_type: 'product_group', num_items: grid.children.length });
});
onlyAvail.addEventListener('change', () => { state.only = onlyAvail.checked; saveState(); renderGrid(); pxFilter('solo_disponibles', state.only ? 'si' : 'no'); });
$('showAll').addEventListener('click', () => { state.cat = 'todo'; state.only = false; state.marca = 'todas'; onlyAvail.checked = false; saveState(); renderBrands(); renderChips(); renderGrid(); pxFilter('limpiar_filtros', 'todo'); });

/* Fotos que no cargan: espacio neutro */
document.addEventListener('error', e => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !im.dataset.ph) return;
  const b = im.closest('.zoom-hit'); if (b) b.disabled = true;
  im.outerHTML = placeholder(im.dataset.ph);
}, true);

/* ---------- Ficha ---------- */
const sheet = $('sheet'), body = $('sheetBody'), lb = $('lb');
const outside = [$('top'), $('main'), $('contacto')];
let cur = null, vi = 0, gi = 0, fromCat = false, savedY = 0;

function statusLine(v) {
  const st = stockOf(v), c = v.color ? ` en ${esc(v.color)}` : '';
  if (st === 'disponible') return `<p class="p-st"><span class="dot"></span>Disponible${c}</p>`;
  if (st === 'agotado' && isHeld(v)) { const h = v._libera ? horaCR(v._libera) : ''; return `<p class="p-st out"><span class="dot off"></span>Apartado${c} por otro cliente${h ? ` · se libera a las ${esc(h)} si no se confirma la compra` : ''}</p>`; }
  if (st === 'agotado') return `<p class="p-st out"><span class="dot off"></span>Agotado${c}</p>`;
  return '<p class="p-st ask-st"><span class="dot half"></span>Disponibilidad por confirmar</p>';
}
function renderSheet() {
  const p = cur, v = p.variantes[vi], media = mediaOf(p, v), n = media.length, st = stockOf(v), name = nameOf(p, v);
  const altOf = i => `${name}${v.color ? ', color ' + v.color : ''}, foto ${i + 1} de ${n}`;
  const slides = n
    ? media.map((src, i) => isVideo(src)
        ? `<div class="slide"><video src="${esc(src)}"${posterOfVideo(src) ? ` poster="${esc(posterOfVideo(src))}"` : ''} controls playsinline preload="metadata"></video></div>`
        : `<div class="slide"><button type="button" class="zoom-hit" data-zoom="${i}" aria-label="Ampliar foto ${i + 1} de ${n}"><img src="${esc(src)}" alt="${esc(altOf(i))}" ${i ? 'loading="lazy"' : ''} draggable="false" data-ph="Foto no encontrada"></button></div>`).join('')
    : `<div class="slide">${brandPh(p, 'Foto próximamente')}</div>`;
  const nav = n > 1 ? `<button class="gal-nav prev" type="button" data-step="-1" aria-label="Foto anterior">${CHEV_L}</button><button class="gal-nav next" type="button" data-step="1" aria-label="Foto siguiente">${CHEV_R}</button><span class="gal-count" id="galCount">1 / ${n}</span>` : '';
  const zoom = media.some(s => !isVideo(s)) ? `<button class="gal-zoom" type="button" data-zoom-cur>${ICON_ZOOM}Ampliar</button>` : '';
  const thumbs = n > 1 ? `<div class="thumbs" role="group" aria-label="Miniaturas">${media.map((src, i) => `<button type="button" class="thumb" data-thumb="${i}" aria-label="Ver ${isVideo(src) ? 'video' : 'foto'} ${i + 1}" aria-current="${i === 0}">${isVideo(src) ? `${posterOfVideo(src) ? `<img class="vposter" src="${esc(posterOfVideo(src))}" alt="" loading="lazy">` : ''}<span class="vthumb">${ICON_PLAY}</span>` : `<img src="${esc(src)}" alt="" loading="lazy">`}</button>`).join('')}</div>` : '';

  const vers = versionsOf(p), ver = v.version || '';
  const verHtml = vers.length > 1 ? `<fieldset class="opts"><legend>Versión: <strong>${esc(ver)}</strong></legend><div class="sw-row">${vers.map(x => {
      const all = p.variantes.filter(y => (y.version || '') === x), out = all.every(y => stockOf(y) === 'agotado');
      return `<button type="button" class="pill${out ? ' off' : ''}" data-ver="${esc(x)}" aria-pressed="${x === ver}">${esc(x)}${out ? ` <small>${all.some(isHeld) ? 'Apartado' : 'Agotado'}</small>` : ''}</button>`;
    }).join('')}</div></fieldset>` : '';
  const same = p.variantes.map((x, i) => [x, i]).filter(([x]) => (x.version || '') === ver);
  const anyImg = true;
  const colHtml = (same.length > 1 || v.color) ? `<fieldset class="opts"><legend>Color: <strong>${esc(v.color || '—')}</strong>${st === 'agotado' ? ` <span class="out-txt">· ${outTxt(v)}</span>` : ''}</legend><div class="sw-row">${same.map(([x, i]) => {
      const out = stockOf(x) === 'agotado', im = firstImg(p, x);
      const hex = /^#[0-9a-f]{3,8}$/i.test(x.muestra || '') ? ` style="background:${x.muestra}"` : '';
      const lbl = esc((x.color || 'Opción ' + (i + 1)) + (out ? ', ' + outTxt(x).toLowerCase() : ''));
      return (im || anyImg)
        ? `<button type="button" class="psw${out ? ' off' : ''}" data-v="${i}" aria-pressed="${i === vi}" aria-label="${lbl}" title="${lbl}">${im ? `<img src="${esc(im)}" alt="" loading="lazy"><span class="cdot"${hex}></span>` : `<span class="bigdot"${hex}></span>`}</button>`
        : `<button type="button" class="sw${out ? ' off' : ''}" data-v="${i}" aria-pressed="${i === vi}"><span class="sq"${hex}></span>${esc(x.color || 'Opción ' + (i + 1))}${out ? ` <small>${outTxt(x)}</small>` : ''}</button>`;
    }).join('')}</div></fieldset>` : '';

  const price = fmt(finalOf(v));
  const label = st === 'agotado' ? (isHeld(v) ? 'Avisarme si se libera' : 'Consultar reposición') : (price ? 'Pedir por WhatsApp' : 'Consultar precio');
  const msg = st === 'agotado' ? msgRestock(p, v) : msgOrder(p, v);
  const cls = st === 'agotado' ? ' wa-out' : '';
  const max = GD.maximo(v), inCart = cartQty(p, v), room = Math.max(0, max - inCart);
  const left = st === 'disponible' ? (max === 1 ? 'Última unidad disponible.' : `${max} unidades disponibles.`) : 'Disponibilidad por confirmar: te la confirmamos al recibir tu pedido.';
  const buy = `<div class="buy"><div class="qty" role="group" aria-label="Cantidad"><button type="button" data-qty="-1" aria-label="Una unidad menos" disabled>−</button><input type="number" id="qtyIn" min="1" max="${room || 1}" value="1" inputmode="numeric" aria-label="Cantidad"${room ? '' : ' disabled'}><button type="button" data-qty="1" aria-label="Una unidad más"${room > 1 ? '' : ' disabled'}>+</button></div><button class="btn btn-dark add" type="button" data-add-sheet${room ? '' : ' disabled'}>${ICON_ADD}Agregar al carrito</button></div>
    <p class="buy-note" id="buyNote">${room ? left : `Ya tenés en el carrito todas las unidades disponibles (${inCart}).`}${inCart && room ? ` Ya tenés ${inCart} en el carrito.` : ''}</p>
    ${waNumber() ? `<a class="wa-link" href="${waLink(msg)}" target="_blank" rel="noopener" ${waAttrs(p, v, 'ficha')}>${ICON_CHAT}¿Preferís consultar antes? Escribinos por WhatsApp</a>` : ''}`;
  const cta = st !== 'agotado' && price ? buy : waNumber()
    ? `<a class="btn wa${cls}" href="${waLink(msg)}" target="_blank" rel="noopener" ${waAttrs(p, v, 'ficha')}>${ICON_CHAT}${label}</a><p class="note">${isHeld(v) ? 'Se abre un chat de WhatsApp con GAMÉ: te avisamos si el apartado vence sin compra.' : st === 'agotado' ? 'Se abre un chat de WhatsApp con GAMÉ para consultar la reposición.' : 'Se abre un chat de WhatsApp con GAMÉ para consultar el precio.'}</p>`
    : `<button class="btn wa${cls}" type="button" disabled>${ICON_CHAT}${label}</button><div class="pending"><p><strong>Configuración pendiente:</strong> falta el número de WhatsApp en <code>config.js</code>. El botón se activa al agregarlo. Este es el mensaje que se enviará:</p><blockquote>${esc(msg)}</blockquote></div>`;
  const specs = detailsOf(p, v), sub = v.subtitulo || p.subtitulo;
  const secs = (Array.isArray(p.secciones) ? p.secciones : []).filter(s => s && (s.titulo || s.texto || s.lista || s.html));
  const more = (p.descripcion || secs.length) ? `<div class="more">${p.descripcion ? `<section class="sec">${paras(p.descripcion)}</section>` : ''}${secs.map(s => `<section class="sec">${s.titulo ? `<h3>${esc(s.titulo)}</h3>` : ''}${s.html ? `<div class="rte">${s.html}</div>` : ''}${paras(s.texto)}${Array.isArray(s.lista) && s.lista.length ? `<ul class="feat">${s.lista.map(x => `<li>${Array.isArray(x) ? `<strong>${esc(x[0])}</strong><br>${esc(x[1])}` : esc(x)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div>` : '';

  body.innerHTML = `<div class="pd">
    <div class="gal-col">
      <div class="gal"><div class="gal-track" id="galTrack" tabindex="0" aria-label="Fotos de ${esc(name)}">${slides}</div>${nav}${zoom}</div>
      ${thumbs}
    </div>
    <div class="info">
      ${p.demo ? '<p class="demo-tag">Producto de demostración · datos de ejemplo</p>' : ''}
      ${(p.categoria || (multiBrand && p.marca)) ? `<p class="p-cat">${multiBrand && p.marca ? `<span class="p-brand">${brandOf(p.marca).logo ? `<img src="${esc(brandOf(p.marca).logo)}" alt="${esc(brandName(p.marca))}">` : esc(brandName(p.marca))}</span>${p.categoria ? ' · ' : ''}` : ''}${p.categoria ? esc(catName(p.categoria)) : ''}</p>` : ''}
      <h2 id="pTitle">${esc(name)}</h2>
      ${sub ? `<p class="p-sub">${esc(sub)}</p>` : ''}
      <p class="p-price">${priceHtml(v)}${price && p.demo ? ' <small>precio de ejemplo</small>' : ''}</p>
      ${verHtml}${colHtml}
      ${statusLine(v)}
      <div class="cta">${cta}</div>
      <button type="button" class="p-share" data-share>${ICON_SHARE}Compartir este producto</button>
      ${(CFG.envio || CFG.retiro) ? `<ul class="ship ship-box">${shipHtml()}</ul>` : ''}
      ${v.sku ? `<p class="sku">Código: ${esc(v.sku)}</p>` : ''}
      ${specs.length ? `<div class="quick"><h3>Resumen rápido</h3><dl class="specs">${specs.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl></div>` : ''}
    </div>
  </div>${more}${waNumber() ? `<div class="stick" id="stick"><div class="sp"><strong>${price || 'Precio a consultar'}</strong><span>${esc(name)}${v.color ? ' · ' + esc(v.color) : ''}</span></div>${ctaFor(p, v, false)}</div>` : ''}`;
  gi = 0;
  bindSticky();
  document.title = `${name} · GAMÉ`;
  bindGallery();
}
let stickIO = null;
function bindSticky() {
  if (stickIO) { stickIO.disconnect(); stickIO = null; }
  const s = $('stick'), c = body.querySelector('.cta');
  if (!s || !c || !('IntersectionObserver' in window)) return;
  stickIO = new IntersectionObserver(([e]) => s.classList.toggle('show', !e.isIntersecting), { root: sheet });
  stickIO.observe(c);
}
function bindGallery() {
  const t = $('galTrack'); if (!t) return;
  let raf = 0;
  t.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth)); if (i !== gi) { gi = i; syncGallery(); } });
  }, { passive: true });
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goSlide(gi + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goSlide(gi - 1); }
  });
  syncGallery();
}
function syncGallery() {
  const n = mediaOf(cur, cur.variantes[vi]).length;
  const c = $('galCount'); if (c) c.textContent = `${gi + 1} / ${n}`;
  body.querySelectorAll('[data-thumb]').forEach(b => {
    const on = Number(b.dataset.thumb) === gi; b.setAttribute('aria-current', on);
    if (on) { const r = b.parentElement; r.scrollLeft = Math.max(0, b.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2); }
  });
  body.querySelectorAll('.slide video').forEach(vd => { try { vd.pause(); } catch (e) {} });
  const pv = body.querySelector('.gal-nav.prev'), nx = body.querySelector('.gal-nav.next');
  if (pv) pv.disabled = gi <= 0;
  if (nx) nx.disabled = gi >= n - 1;
}
function goSlide(i) {
  const t = $('galTrack'), n = mediaOf(cur, cur.variantes[vi]).length;
  if (!t || !n) return;
  i = Math.max(0, Math.min(n - 1, i));
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  t.scrollTo({ left: i * t.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
}
function selectVariant(i, focusSel) {
  if (i === vi || i < 0) return;
  const keep = sheet.scrollTop; vi = i; sel.set(cur._key, i); renderSheet(); sheet.scrollTop = keep;
  const nb = body.querySelector(focusSel); if (nb) nb.focus({ preventScroll: true });
}
body.addEventListener('click', e => {
  const s = e.target.closest('[data-v]');
  if (s) return selectVariant(Number(s.dataset.v), `[data-v="${s.dataset.v}"]`);
  const vb = e.target.closest('[data-ver]');
  if (vb) {
    const ver = vb.dataset.ver, color = cur.variantes[vi].color;
    const opts = cur.variantes.map((x, i) => [x, i]).filter(([x]) => (x.version || '') === ver);
    const pick = (opts.find(([x]) => x.color === color) || opts.find(([x]) => notOut(x)) || opts[0] || [])[1];
    return selectVariant(pick, `[data-ver="${CSS.escape(ver)}"]`);
  }
  const st = e.target.closest('[data-step]'); if (st) return goSlide(gi + Number(st.dataset.step));
  const th = e.target.closest('[data-thumb]'); if (th) { pxImage('seleccionar', Number(th.dataset.thumb)); return goSlide(Number(th.dataset.thumb)); }
  const z = e.target.closest('[data-zoom]'); if (z) { pxImage('ampliar', Number(z.dataset.zoom)); return openLb(Number(z.dataset.zoom)); }
  if (e.target.closest('[data-zoom-cur]')) { pxImage('ampliar', gi); return openLb(gi); }
});

function setOutsideInert(on) { outside.forEach(el => { el.inert = on; }); }
function openProduct(key) {
  const p = products.find(x => x._key === key); if (!p) return;
  const reopen = !sheet.hidden && cur && cur._key === key;
  if (sheet.hidden) savedY = window.scrollY;
  cur = p;
  vi = selIdx(p);
  renderSheet();
  if (!reopen) PX.track('ViewContent', pxProduct(p, p.variantes[vi]));
  document.body.classList.add('sheet-open');
  sheet.hidden = false; sheet.scrollTop = 0;
  document.documentElement.classList.add('lock'); setOutsideInert(true);
  $('closeSheet').focus({ preventScroll: true });
}
function closeSheet(fromHash) {
  if (sheet.hidden) return;
  if (!lb.hidden) closeLb();
  const key = cur && cur._key;
  if (stickIO) stickIO.disconnect();
  sheet.hidden = true; body.innerHTML = ''; cur = null;
  document.documentElement.classList.remove('lock'); setOutsideInert(false);
  document.body.classList.remove('sheet-open');
  document.title = BASE_TITLE;
  if (key) refreshCard(key);
  window.scrollTo({ top: savedY, behavior: 'instant' });
  if (!fromHash && (/^#p-/.test(location.hash) || /^\/products\//.test(location.pathname))) {
    if (fromCat) history.back();
    else { try { history.replaceState(null, '', '/'); } catch (e) { location.hash = 'catalogo'; } }
  }
  fromCat = false;
  const c = key && grid.querySelector(`li[data-key="${key}"] h3 a`);
  if (c) c.focus({ preventScroll: true });
  requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: 'instant' }));
}
grid.addEventListener('click', e => {
  const b = e.target.closest('[data-cv]');
  if (b) {
    const key = b.closest('li[data-key]').dataset.key, p = products.find(x => x._key === key), i = Number(b.dataset.cv);
    if (!p || selIdx(p) === i) return;
    sel.set(key, i); refreshCard(key, `[data-cv="${i}"]`, true);
    return;
  }
  if (e.target.closest('[data-open]')) { fromCat = true; savedY = window.scrollY; }
});
$('closeSheet').addEventListener('click', () => closeSheet(false));
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('marca-')) {
    closeSheet(true);
    setBrand(h.slice(6), false);
    requestAnimationFrame(() => $('catalogo').scrollIntoView());
    return;
  }
  const ini = !h && /^\/products\//.test(location.pathname) ? CFG.producto : '';
  if (ini && products.some(p => p._key === ini)) openProduct(ini);
  else if (h.startsWith('p-') && products.some(p => p._key === h.slice(2))) openProduct(h.slice(2));
  else closeSheet(true);
}
window.addEventListener('hashchange', route);

/* ---------- Foto ampliada ---------- */
const lbImg = $('lbImg'), lbStage = $('lbStage'), lbZoom = $('lbZoom');
let lbList = [], lbI = 0, zoomed = false, tx = null;
function openLb(i) {
  const media = mediaOf(cur, cur.variantes[vi]);
  lbList = media.filter(s => !isVideo(s)); if (!lbList.length) return;
  const at = lbList.indexOf(media[i]);
  lbI = at < 0 ? 0 : at;
  lb.hidden = false; sheet.inert = true; showLb(); $('lbClose').focus({ preventScroll: true });
}
function showLb() {
  setZoom(false);
  const v = cur.variantes[vi];
  lbImg.src = lbList[lbI];
  lbImg.alt = `${nameOf(cur, v)}${v.color ? ', color ' + v.color : ''}, foto ${lbI + 1} de ${lbList.length}`;
  $('lbCount').textContent = `${lbI + 1} / ${lbList.length}`;
  $('lbPrev').hidden = $('lbNext').hidden = lbList.length < 2;
  $('lbPrev').disabled = lbI === 0; $('lbNext').disabled = lbI === lbList.length - 1;
}
function setZoom(z) {
  zoomed = z; lb.classList.toggle('zoomed', z); lbZoom.textContent = z ? 'Alejar' : 'Acercar';
  if (z) {
    const w = Math.max(lbStage.clientWidth * 2.2, lbImg.naturalWidth || 0);
    Object.assign(lbImg.style, { width: w + 'px', maxWidth: 'none', maxHeight: 'none', height: 'auto' });
    requestAnimationFrame(() => { lbStage.scrollLeft = (lbStage.scrollWidth - lbStage.clientWidth) / 2; lbStage.scrollTop = (lbStage.scrollHeight - lbStage.clientHeight) / 2; });
  } else lbImg.removeAttribute('style');
}
function stepLb(d) { const i = lbI + d; if (i < 0 || i >= lbList.length) return; lbI = i; showLb(); }
function closeLb() {
  lb.hidden = true; sheet.inert = false; setZoom(false);
  if (cur) goSlide(mediaOf(cur, cur.variantes[vi]).indexOf(lbList[lbI]));
}
lbImg.addEventListener('click', () => setZoom(!zoomed));
lbImg.addEventListener('error', () => { $('lbCount').textContent = 'No se pudo cargar esta foto'; });
lbZoom.addEventListener('click', () => setZoom(!zoomed));
$('lbClose').addEventListener('click', closeLb);
$('lbPrev').addEventListener('click', () => stepLb(-1));
$('lbNext').addEventListener('click', () => stepLb(1));
lbStage.addEventListener('touchstart', e => { tx = (!zoomed && e.touches.length === 1) ? e.touches[0].clientX : null; }, { passive: true });
lbStage.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
}, { passive: true });
document.addEventListener('keydown', e => {
  if (!lb.hidden) {
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') stepLb(1);
    else if (e.key === 'ArrowLeft') stepLb(-1);
  } else if (!sheet.hidden && cartEl.hidden && e.key === 'Escape') closeSheet(false);
});

/* ---------- Carrito ---------- */
const CART = GD.carrito, cartEl = $('cart'), cartBody = $('cartBody'), cartFoot = $('cartFoot'), toastEl = $('toast');
const refOf = (p, v) => GD.ref(p._key, v);
const ENTREGAS = [
  ['correos', 'Envío por Correos de Costa Rica', 'No incluido: te confirmamos el costo por WhatsApp.'],
  ['retiro', 'Retiro en sucursal Parabrisas Joan', CFG.ubicacion || '']
];
let entrega = 'correos', cartNotes = [], cartLastFocus = null, toastT = 0;
try { const e = localStorage.getItem('game-entrega'); if (ENTREGAS.some(x => x[0] === e)) entrega = e; } catch (e) {}
function cartQty(p, v) { const it = CART.leer().find(x => x.ref === refOf(p, v)); return it ? it.qty : 0; }
/* Une el carrito guardado con el catálogo actual y lo ajusta al inventario */
function cartLines() {
  const items = CART.leer(), lines = [], notes = [];
  let changed = false;
  items.forEach(it => {
    const p = products.find(x => x._key === it.key), v = p && p.variantes.find(x => refOf(p, x) === it.ref);
    if (!p || !v) { changed = true; notes.push('Quitamos un artículo que ya no está en el catálogo.'); return; }
    const max = GD.maximo(v), nm = nameOf(p, v) + (v.color ? ' (' + v.color + ')' : '');
    if (max <= 0) { changed = true; notes.push(`${nm} se agotó y lo quitamos del carrito.`); return; }
    const q = Math.min(Math.max(1, Math.floor(it.qty)), max);
    if (q !== it.qty) { changed = true; notes.push(`${nm}: ajustamos la cantidad a ${q}, lo que hay disponible.`); }
    lines.push({ it: Object.assign({}, it, { qty: q, vid: v._vid || null }), p, v, max });
  });
  if (changed) { CART.guardar(lines.map(l => l.it)); cartNotes = cartNotes.concat(notes); }
  return lines;
}
function updateBadge() {
  const n = cartLines().reduce((a, l) => a + l.it.qty, 0);
  ['cartBtn', 'cartBtn2'].forEach(id => {
    const b = $(id); if (!b) return;
    const c = b.querySelector('.cart-n'); c.hidden = !n; c.textContent = n;
    b.setAttribute('aria-label', n ? `Carrito, ${n} ${n === 1 ? 'artículo' : 'artículos'}` : 'Carrito vacío');
  });
}
function bump() { ['cartBtn', 'cartBtn2'].forEach(id => { const b = $(id); if (!b) return; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }); }
/* Compartir el enlace directo del producto abierto */
async function shareProduct() {
  if (!cur) return;
  const v = cur.variantes[vi], name = nameOf(cur, v);
  const url = location.origin + '/products/' + cur._key;
  const pr = plain(fmt(finalOf(v)));
  const text = `${name}${pr ? ' · ' + pr : ''} en GAMÉ`;
  PX.custom('CompartirProducto', { content_name: name, content_ids: [contentId(cur, v)] });
  if (navigator.share) {
    try { await navigator.share({ title: name, text, url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('Enlace copiado. Pegalo donde quieras compartirlo.'); }
  catch (e) { window.prompt('Copiá este enlace:', url); }
}
$('shareBtn').addEventListener('click', shareProduct);
document.addEventListener('click', e => { if (e.target.closest('[data-share]')) shareProduct(); });
function toast(msg, withCart) {
  clearTimeout(toastT);
  toastEl.innerHTML = `<span>${esc(msg)}</span>${withCart ? '<button type="button" data-open-cart>Ver carrito</button>' : ''}`;
  toastEl.hidden = false;
  toastT = setTimeout(() => { toastEl.hidden = true; }, 4000);
}
function setQty(p, v, q) {
  const items = CART.leer(), r = refOf(p, v), i = items.findIndex(x => x.ref === r);
  if (q <= 0) { if (i >= 0) items.splice(i, 1); }
  else if (i >= 0) items[i].qty = q;
  else items.push({ ref: r, key: p._key, vid: v._vid || null, sku: v.sku || '', color: v.color || '', version: v.version || '', qty: q });
  CART.guardar(items);
}
function addToCart(p, v, qty) {
  const max = GD.maximo(v), have = cartQty(p, v), want = Math.min(max, have + qty), added = want - have;
  if (max <= 0) { toast('Este color está agotado.'); return 0; }
  if (added <= 0) { toast(`Ya tenés en el carrito todas las unidades disponibles (${have}).`, true); return 0; }
  setQty(p, v, want);
  PX.track('AddToCart', pxProduct(p, v, added));
  toast(added < qty ? `Agregamos ${added}: es lo que hay disponible.` : (added === 1 ? 'Agregado al carrito' : `Agregaste ${added} al carrito`), true);
  bump();
  return added;
}
function removeFromCart(l, qty) {
  setQty(l.p, l.v, l.it.qty - qty);
  PX.custom('RemoveFromCart', pxProduct(l.p, l.v, qty));
}
function cartTotals(lines) {
  return lines.reduce((a, l) => { a.n += l.it.qty; a.total += finalOf(l.v) * l.it.qty; if (!finalOf(l.v)) a.ask = true; return a; }, { n: 0, total: 0, ask: false });
}
function renderCart() {
  if (cartEl.hidden) return;
  const lines = cartLines(), t = cartTotals(lines);
  const notes = cartNotes.length ? `<div class="cart-notes" role="status">${[...new Set(cartNotes)].map(esc).join('<br>')}</div>` : '';
  if (!lines.length) {
    cartBody.innerHTML = notes + `<div class="cart-empty">${ICON_BAG}<strong>Tu carrito está vacío</strong><p>Elegí un color en el catálogo y tocá “Agregar”.</p><button type="button" class="btn btn-dark sm" data-close-cart data-go-cat>Ver catálogo</button></div>`;
    cartFoot.hidden = true; cartFoot.innerHTML = '';
    return;
  }
  cartBody.innerHTML = notes + `<ul class="cart-list">${lines.map(l => {
    const { p, v, it, max } = l, name = nameOf(p, v), img = firstImg(p, v), st = stockOf(v), sub = finalOf(v) * it.qty;
    const vtxt = [v.version, v.color].filter(Boolean).join(' · ') + (v.sku ? ` · Cód. ${v.sku}` : '');
    return `<li class="ci" data-ref="${esc(it.ref)}">
      <a class="ci-ph" href="#p-${p._key}" data-cart-open tabindex="-1" aria-hidden="true">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : brandPh(p, '')}</a>
      <div>
        <a class="ci-name" href="#p-${p._key}" data-cart-open>${esc(name)}</a>
        ${vtxt ? `<p class="ci-var">${esc(vtxt)}</p>` : ''}
        <p class="ci-price">${priceHtml(v)}</p>
        ${st === 'consultar' ? '<p class="ci-st">Disponibilidad por confirmar</p>' : ''}
        <div class="ci-row"><div class="qty sm" role="group" aria-label="Cantidad de ${esc(name)}"><button type="button" data-cq="-1" aria-label="Una unidad menos"${it.qty <= 1 ? ' disabled' : ''}>−</button><output aria-live="polite">${it.qty}</output><button type="button" data-cq="1" aria-label="Una unidad más"${it.qty >= max ? ' disabled' : ''}>+</button></div><button type="button" class="ci-rm" data-crm>Quitar</button></div>
        ${st === 'disponible' && it.qty >= max ? `<p class="ci-max">${max === 1 ? 'Es la última unidad disponible' : `Máximo disponible: ${max}`}</p>` : ''}
      </div>
      <p class="ci-sub">${sub ? fmt(sub) : '—'}</p>
    </li>`;
  }).join('')}</ul>`;
  cartFoot.hidden = false;
  cartFoot.innerHTML = `<fieldset class="deliv"><legend>Entrega</legend>${ENTREGAS.map(([id, t1, t2]) => `<label><input type="radio" name="entrega" value="${id}"${entrega === id ? ' checked' : ''}><span><strong>${esc(t1)}</strong>${t2 ? `<br><span class="cart-note">${esc(t2)}</span>` : ''}</span></label>`).join('')}</fieldset>
    <div class="tot"><span>Total${t.n > 1 ? ` (${t.n} artículos)` : ''}</span><strong>${t.total ? fmt(t.total) : 'A consultar'}</strong></div>
    ${t.ask && t.total ? '<p class="cart-note">Más los artículos con precio a consultar.</p>' : ''}
    <button type="button" class="btn btn-dark" id="sendOrder">${ICON_CHECK}Hacer mi pedido</button>
    ${waNumber() ? `<button type="button" class="btn wa-out" id="sendQuote">${ICON_CHAT}Prefiero cotizar por WhatsApp</button>` : ''}
    <p class="cart-err" id="cartErr" role="alert"></p>
    <p class="cart-note">Dejás tu pedido acá y no pagás todavía: te confirmamos disponibilidad, envío y forma de pago por WhatsApp.</p>`;
}
function openCart() {
  cartLastFocus = document.activeElement;
  cartNotes = [];
  cartEl.hidden = false; toastEl.hidden = true;
  document.body.classList.add('cart-open'); document.documentElement.classList.add('lock');
  [...outside, sheet, $('fab')].forEach(el => { if (el) el.inert = true; });
  renderCart();
  cartEl.querySelector('.cart-head .icon-btn').focus({ preventScroll: true });
}
function closeCart() {
  if (cartEl.hidden) return;
  cartEl.hidden = true;
  document.body.classList.remove('cart-open');
  sheet.inert = false; $('fab').inert = false;
  if (sheet.hidden) { document.documentElement.classList.remove('lock'); setOutsideInert(false); }
  if (cartLastFocus && document.contains(cartLastFocus)) cartLastFocus.focus({ preventScroll: true });
}
function cartMessage(lines) {
  const t = cartTotals(lines), ent = ENTREGAS.find(x => x[0] === entrega);
  let s = `¡Hola, GAMÉ! Quiero cotizar este pedido.\n\n`;
  s += lines.map(({ p, v, it }) => {
    const pr = finalOf(v);
    return `• ${it.qty} × ${nameOf(p, v)}${v.version && !(v.modelo || '').includes(v.version) ? ' ' + v.version : ''}${v.color ? ' · ' + v.color : ''}${v.sku ? ` (cód. ${v.sku})` : ''}: ${pr ? plain(fmt(pr * it.qty)) : 'precio a consultar'}${stockOf(v) === 'consultar' ? ' (disponibilidad por confirmar)' : ''}`;
  }).join('\n');
  if (t.total) s += `\nTotal: ${plain(fmt(t.total))}${t.ask ? ' + artículos a consultar' : ''}`;
  s += `\nEntrega: ${ent ? ent[1] : ''}`;
  return s + '\n\n¿Me confirman disponibilidad, costo de envío y forma de pago?';
}
function sendQuote() {
  const lines = cartLines(); if (!lines.length || !waNumber()) return;
  window.open(waLink(cartMessage(lines)), '_blank', 'noopener');
}
async function sendOrder(btn) {
  const err = $('cartErr'), lines = cartLines(); if (!lines.length) return;
  err.textContent = '';
  const label = btn.innerHTML;
  btn.disabled = true; btn.textContent = 'Preparando tu pedido…';
  try {
    await CART.listo(ENTREGAS.find(x => x[0] === entrega)[1]);
    location.href = '/checkout';
    setTimeout(() => { btn.disabled = false; btn.innerHTML = label; }, 8000);
  } catch (e) {
    console.warn(e); btn.disabled = false; btn.innerHTML = label;
    const ce = $('cartErr'); if (ce) ce.textContent = 'No pudimos preparar tu pedido. Revisá tu conexión e intentá de nuevo, o escribinos por WhatsApp.';
  }
}
['cartBtn', 'cartBtn2'].forEach(id => $(id).addEventListener('click', openCart));
cartEl.addEventListener('click', e => {
  if (e.target.closest('[data-close-cart]')) { const go = e.target.closest('[data-go-cat]'); closeCart(); if (go) { if (!sheet.hidden) closeSheet(false); $('catalogo').scrollIntoView({ behavior: 'smooth' }); } return; }
  if (e.target.closest('[data-cart-open]')) { closeCart(); return; }
  const li = e.target.closest('.ci');
  if (li) {
    const l = cartLines().find(x => x.it.ref === li.dataset.ref); if (!l) return;
    const q = e.target.closest('[data-cq]');
    if (q) {
      const d = Number(q.dataset.cq);
      if (d > 0) { if (l.it.qty >= l.max) return; setQty(l.p, l.v, l.it.qty + 1); PX.track('AddToCart', pxProduct(l.p, l.v, 1)); }
      else if (l.it.qty > 1) removeFromCart(l, 1);
      renderCart(); updateBadge();
      const nb = cartBody.querySelector(`.ci[data-ref="${CSS.escape(l.it.ref)}"] [data-cq="${d}"]`); if (nb && !nb.disabled) nb.focus(); else { const o = cartBody.querySelector(`.ci[data-ref="${CSS.escape(l.it.ref)}"] [data-cq]:not(:disabled)`); if (o) o.focus(); }
      return;
    }
    if (e.target.closest('[data-crm]')) {
      removeFromCart(l, l.it.qty); renderCart(); updateBadge();
      const f = cartBody.querySelector('.ci-name, [data-go-cat]'); if (f) f.focus();
      return;
    }
  }
  if (e.target.closest('#sendQuote')) return sendQuote();
  const so = e.target.closest('#sendOrder'); if (so) sendOrder(so);
});
cartEl.addEventListener('change', e => {
  if (e.target.name === 'entrega') { entrega = e.target.value; try { localStorage.setItem('game-entrega', entrega); } catch (x) {} }
});
cartEl.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.stopPropagation(); closeCart(); }
  if (e.key === 'Tab') {
    const f = [...cartEl.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled)')].filter(x => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
toastEl.addEventListener('click', e => { if (e.target.closest('[data-open-cart]')) openCart(); });
/* Agregar desde tarjetas y barra fija */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const p = products.find(x => x._key === b.dataset.add), v = p && p.variantes[Number(b.dataset.vi)];
  if (!p || !v) return;
  if (addToCart(p, v, 1) > 0) {
    if (b.closest('.card')) {
      b.classList.add('added'); b.innerHTML = ICON_CHECK + 'Agregado';
      setTimeout(() => { if (b.isConnected) { b.classList.remove('added'); b.innerHTML = ICON_ADD + 'Agregar'; } }, 1600);
    }
    if (cur && !sheet.hidden && cur._key === p._key) refreshBuy();
  }
});
/* Ficha: cantidad y agregar */
function refreshBuy() {
  if (!cur) return;
  const v = cur.variantes[vi], input = $('qtyIn'); if (!input) return;
  const max = GD.maximo(v), have = cartQty(cur, v), room = Math.max(0, max - have);
  input.max = room || 1; input.value = Math.min(Math.max(1, Number(input.value) || 1), room || 1); input.disabled = !room;
  const add = body.querySelector('[data-add-sheet]'); if (add) add.disabled = !room;
  const st = stockOf(v), note = $('buyNote');
  const left = st === 'disponible' ? (max === 1 ? 'Última unidad disponible.' : `${max} unidades disponibles.`) : 'Disponibilidad por confirmar: te la confirmamos al recibir tu pedido.';
  if (note) note.textContent = room ? left + (have ? ` Ya tenés ${have} en el carrito.` : '') : `Ya tenés en el carrito todas las unidades disponibles (${have}).`;
  syncQtyBtns();
}
function syncQtyBtns() {
  const input = $('qtyIn'); if (!input) return;
  const q = Number(input.value), mx = Number(input.max);
  body.querySelector('[data-qty="-1"]').disabled = input.disabled || q <= 1;
  body.querySelector('[data-qty="1"]').disabled = input.disabled || q >= mx;
}
body.addEventListener('click', e => {
  const q = e.target.closest('[data-qty]');
  if (q) { const input = $('qtyIn'); input.value = Math.min(Number(input.max), Math.max(1, (Number(input.value) || 1) + Number(q.dataset.qty))); syncQtyBtns(); return; }
  if (e.target.closest('[data-add-sheet]')) {
    const input = $('qtyIn'), n = Math.max(1, Math.floor(Number(input.value) || 1));
    if (addToCart(cur, cur.variantes[vi], n) > 0) { input.value = 1; refreshBuy(); }
  }
});
body.addEventListener('input', e => { if (e.target.id === 'qtyIn') { const i = e.target; if (i.value !== '') i.value = Math.min(Number(i.max), Math.max(1, Math.floor(Number(i.value) || 1))); syncQtyBtns(); } });
window.addEventListener('game-carrito', () => { updateBadge(); renderCart(); });
window.addEventListener('game-carrito-aviso', e => { toast(e.detail, true); if (cur && !sheet.hidden) refreshBuy(); });
window.addEventListener('pageshow', e => { if (e.persisted) CART.recargar(); });

/* ---------- Meta Pixel: eventos ---------- */
function pxFilter(type, value) { PX.custom('FilterProducts', { filter_type: type, filter_value: value, brand: state.marca === 'todas' ? 'Todas' : brandName(state.marca), content_category: state.cat === 'todo' ? 'Todo' : catName(state.cat), solo_disponibles: state.only, num_items: grid.children.length }); }
function pxImage(action, index) {
  if (!cur) return;
  const v = cur.variantes[vi], o = pxProduct(cur, v);
  PX.custom('ProductImageClick', { action, image_index: index + 1, image_count: mediaOf(cur, v).length, content_ids: o.content_ids, content_name: o.content_name, content_category: o.content_category, content_type: 'product', variant: o.variant });
}
/* WhatsApp: Contact + WhatsAppClick. InitiateCheckout se envía al enviar la cotización del carrito.
   Un clic NO es una compra ni un mensaje enviado: no se registra Purchase ni Lead. */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a) return;
  const where = a.dataset.wa || 'otro';
  const p = a.dataset.key ? products.find(x => x._key === a.dataset.key) : null;
  const v = p ? p.variantes[Number(a.dataset.vi)] : null;
  if (p && v) {
    const o = pxProduct(p, v, 1), order = stockOf(v) !== 'agotado';
    PX.track('Contact', Object.assign({ placement: where }, o));
    PX.custom('WhatsAppClick', Object.assign({ placement: where, intent: order ? 'pedido' : 'consultar_reposicion' }, o));
  } else {
    PX.track('Contact', { placement: where, content_type: 'contact' });
    PX.custom('WhatsAppClick', { placement: where, intent: 'consulta_general' });
  }
});
/* ScrollDepth: 25, 50, 75 y 100 % de la página, una vez por visita */
{
  const marks = [25, 50, 75, 100], done = new Set();
  let raf = 0;
  const check = () => {
    raf = 0;
    if (!sheet.hidden) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max <= 0 ? 100 : Math.min(100, Math.round(window.scrollY / max * 100));
    marks.forEach(m => { if (pct >= m && !done.has(m) && PX.custom('ScrollDepth', { percent: m })) done.add(m); });
  };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
}

renderBrandCards();
renderReel();
renderBrands();
renderChips();
renderGrid();
grid.removeAttribute('aria-busy');
route();
updateBadge();
if (CFG.filtro && !location.hash) requestAnimationFrame(() => $('catalogo').scrollIntoView({ behavior: 'instant' }));
if (CFG.abrirCarrito || location.hash === '#carrito') openCart();
});
