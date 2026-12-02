/* =========================================================
   CONFIGURACIÓN DE GAMÉ
   Con Supabase conectado, el WhatsApp, los textos y las políticas
   se cambian en el panel (tu-sitio/admin → Tienda) y reemplazan
   lo que diga aquí. Este archivo queda como respaldo.
   Cambiá solo el texto entre comillas. Si un dato queda
   vacío (""), la página simplemente no lo muestra.
   ========================================================= */
window.GAME_CONFIG = {

  // WhatsApp de GAMÉ. Puede ir con o sin +506, espacios o guiones:
  //   "+506 8888-7777"  o  "88887777"  (si son 8 dígitos se agrega 506).
  // Si queda vacío, los botones de pedido se desactivan.
  whatsapp: "+506 8326-7381",

  // Meta Pixel (conjunto de datos "Game Thule")
  // Solo se activa si la persona acepta el aviso de privacidad.
  // Para desactivarlo por completo, dejá id: "".
  metaPixel: {
    id: "982984481239746",
    moneda: "CRC"
  },

  // Base de datos (Supabase): inventario, precios, fotos y pedidos en línea.
  // Si queda vacío, la página usa catalogo.js y el carrito igual funciona,
  // pero las cotizaciones no se guardan y no hay panel de administrador.
  supabase: {
    url: "",     // Project URL, por ejemplo "https://abcdxyz.supabase.co"
    clave: ""    // Publishable key (sb_publishable_...) o la clave "anon"
  },

  // Otros datos de contacto (opcionales)
  instagram: "",      // usuario sin @, por ejemplo "game.cr"
  correo: "",
  ubicacion: "Parabrisas Joan, 1 km al norte del Hospital San Carlos",

  // Entrega: frases cortas que aparecen en la portada y en cada producto
  envio: "Envíos por Correos de Costa Rica",
  retiro: "O retiralo en nuestra sucursal: Parabrisas Joan, 1 km al norte del Hospital San Carlos",
  horario: "",

  // Portada
  portada: {
    // Una foto ("fotos/portada.jpg") o varias recortadas en lista, como ahora
    foto: ["fotos/aion/aion-28l-dark-slate-1.webp", "fotos/aion/aion-28l-nutria-1.webp", "fotos/aion/aion-28l-negro-1.webp"],
    textoFoto: "Mochilas Thule Aion en tres colores",   // descripción breve, para accesibilidad
    texto: "Mochilas, bolsos y organizadores Thule, y equipo de camping KOP: sillas, hieleras, parrillas y luces. Elegí, agregá al carrito y te lo enviamos por Correos de Costa Rica."
  },

  // Frases que pasan en la franja negra bajo la portada
  destacados: [
    "Distribuidor oficial Thule",
    "Envíos por Correos de Costa Rica",
    "Pedidos y consultas por WhatsApp",
    "Retiro en sucursal Parabrisas Joan"
  ],

  // Políticas: pegá aquí el texto real. Dejá una línea en blanco entre párrafos.
  entregas: "Enviamos tu pedido por Correos de Costa Rica. Al confirmar tu pedido por WhatsApp te indicamos el costo y el tiempo de entrega según tu destino.\n\nSi preferís, también podés retirarlo en nuestra sucursal física: Parabrisas Joan, 1 km al norte del Hospital San Carlos.",
  garantias: "Todos los productos tienen garantía por defectos de fabricación durante 30 días hábiles, contados desde la fecha de entrega o retiro.\n\nPara hacerla efectiva, escribinos por WhatsApp con tu comprobante de compra, fotos del defecto y una breve descripción. Revisamos el producto en el local o coordinamos el envío por Correos de Costa Rica. Si el defecto se confirma, lo reparamos, lo cambiamos por uno igual o equivalente, o te devolvemos el dinero.\n\nLa garantía no cubre desgaste normal por uso, golpes, cortes, manchas, mal uso, accidentes ni modificaciones o reparaciones hechas por terceros.",
  devoluciones: ""
};
