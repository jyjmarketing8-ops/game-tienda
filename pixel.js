/* =========================================================
   Meta Pixel · conjunto de datos "Game Thule" (ID en config.js)
   El código base oficial se carga solo cuando la persona acepta
   el aviso de privacidad. No se envían datos personales.
   ========================================================= */
(function () {
  var C = (window.GAME_CONFIG && window.GAME_CONFIG.metaPixel) || {};
  var ID = String(C.id || '').replace(/\D/g, '');
  var CURRENCY = C.moneda || 'CRC';
  var KEY = 'game-consentimiento-meta', EID = 'game-eid';
  var loaded = false;
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function eventId() { return 'gm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); }
  function granted() { return read() === 'granted'; }
  /* Identificador anónimo del navegador (no es un dato personal); permite unir
     la cotización del sitio con la venta que se confirma después en el panel. */
  function externalId() {
    try {
      var v = localStorage.getItem(EID);
      if (!v) { v = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12); localStorage.setItem(EID, v); }
      return v;
    } catch (e) { return ''; }
  }
  function cookie(n) { var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; }
  function load() {
    if (loaded || !ID) return;
    loaded = true;
    /* Código base oficial de Meta Pixel */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('consent', 'grant');
    var eid = externalId();
    fbq('init', ID, eid ? { external_id: eid } : {});
    fbq('track', 'PageView', {}, { eventID: eventId() });
  }
  function send(kind, name, params, id) {
    if (!loaded || !granted() || typeof window.fbq !== 'function') return false;
    var p = params || {};
    window.fbq(kind, name, p, { eventID: id || eventId() });
    if (window.GamePixel.debug) console.log('[Meta Pixel]', kind, name, p);
    return true;
  }
  window.GamePixel = {
    debug: false,
    currency: CURRENCY,
    enabled: function () { return !!ID; },
    choice: function () { return read(); },
    grant: function () { store('granted'); if (loaded) window.fbq('consent', 'grant'); else load(); },
    deny: function () { store('denied'); if (loaded && window.fbq) window.fbq('consent', 'revoke'); },
    track: function (name, params, id) { return send('track', name, params, id); },
    custom: function (name, params, id) { return send('trackCustom', name, params, id); },
    /* Datos técnicos que acompañan una cotización, solo con consentimiento.
       Sirven para que la venta confirmada (Purchase) se atribuya al anuncio. */
    rastreo: function () {
      if (!granted() || !ID) return { consent: false };
      return { consent: true, fbp: cookie('_fbp'), fbc: cookie('_fbc'), ua: navigator.userAgent, eid: externalId(), url: location.origin + location.pathname };
    }
    /* Purchase NO se envía desde el navegador: se envía desde el servidor
       (api/compra.js) cuando un administrador marca el pedido como vendido. */
  };
  if (granted()) load();
})();
