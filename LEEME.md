# GAMÉ · Guía

```
index.html          la tienda (catálogo, ficha de producto y carrito)
gracias.html        página “¡Gracias por su cotización!”
admin.html          panel de administrador (no aparece en la tienda)
config.js           WhatsApp, contacto, portada, políticas, Meta Pixel y Supabase
catalogo.js         catálogo de respaldo (se usa mientras no haya base de datos)
datos.js, pixel.js  funciones internas (no hace falta tocarlas)
api/compra.js       envía las ventas confirmadas a Meta (corre en Vercel)
supabase/schema.sql base de datos: se pega una vez en Supabase
supabase/apartados.sql apartado de stock 2 horas (se ejecuta después de schema.sql)
supabase/ventas.sql    comisión de ventas, solo para administradores (después de schema.sql)
fotos/, marca/      fotos de productos y logo
vercel.json         configuración de Vercel
```

## Cómo funciona

1. El cliente elige colores y cantidades y los agrega al **carrito**. No puede agregar más unidades de las que hay en inventario.
2. Toca **Enviar cotización por WhatsApp**. Se guarda la cotización (número `GM-…`), se abre WhatsApp con el detalle y pasa a la página **Gracias por su cotización**.
3. Vos respondés por WhatsApp, cobrás y en el panel tocás **Marcar vendido**. Eso descuenta el inventario y envía la compra (Purchase) a Meta con el monto real.

El inventario **no baja con las cotizaciones**, solo con las ventas que marcás.

---

## 1. Conectar la base de datos (Supabase, gratis) — una sola vez

1. Entrá a **supabase.com** → *Start your project* → creá una cuenta y un proyecto (*New project*). Región sugerida: *East US (North Virginia)*. Guardá la contraseña de la base de datos.
2. Menú izquierdo → **SQL Editor** → *New query*. Abrí `supabase/schema.sql`, copiá **todo**, pegalo y tocá **Run**. Debe decir *Success*.
3. **Authentication → Users → Add user → Create new user**: tu correo y una contraseña (marcá *Auto Confirm User*). Repetí para cada persona que administre.
4. Volvé a **SQL Editor**, pegá esto con **tu correo** y tocá **Run**:
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'tu-correo@ejemplo.com'
   on conflict (user_id) do nothing;
   ```
5. **Authentication → Sign In / Providers** (o *Settings*): desactivá **Allow new users to sign up**, para que nadie más pueda crear cuentas.
6. **Project Settings → API Keys**: copiá la **Publishable key** (`sb_publishable_…`). Si tu proyecto solo muestra claves antiguas, usá la `anon`. **Nunca** uses la *secret* ni la `service_role`.
   En **Project Settings → Data API** copiá la **Project URL**.
7. En `config.js`:
   ```js
   supabase: {
     url: "https://TU-PROYECTO.supabase.co",
     clave: "sb_publishable_..."
   },
   ```
8. Publicá (sección 4), entrá a **tu-sitio/admin**, iniciá sesión → **Productos → Importar catálogo actual**. Eso carga los productos, colores, precios, existencias y fotos de `catalogo.js`. Desde ese momento la tienda lee todo de la base de datos.

> Si la base de datos falla o está vacía, la tienda muestra `catalogo.js` automáticamente y el carrito sigue funcionando (las cotizaciones llegan igual por WhatsApp, pero no quedan guardadas en el panel).

## 2. Panel de administrador (tu-sitio/admin)

Todo se cambia desde el panel, sin tocar archivos. Funciona en la compu y en el celular. No hay ningún enlace al panel en la tienda, y sin una cuenta de administrador nadie puede ver pedidos ni cambiar nada (lo impide la base de datos).

- **Inicio**: cuántas cotizaciones hay por atender, cuántos colores están agotados y qué productos están incompletos (sin fotos, precio, stock o descripción), con un botón **Completar** en cada uno. Abajo, **¿Cómo hago…?** explica paso a paso los cambios más comunes.
- **Pedidos**: cotizaciones recibidas. *Marcar vendido* (con el monto cobrado), *Cancelar cotización*, *Anular venta* (devuelve las unidades) y *Reenviar compra a Meta*.
- **Precios y stock**: todos los colores en una tabla. Buscá, cambiá existencias (− y +), precio, descuento % y visibilidad, y tocá *Guardar cambios*. Filtros: con stock, agotados, por confirmar, con descuento, ocultos y por marca.
- **Productos**: tocá uno para editarlo en cuatro pasos (datos básicos · colores, precios y fotos · descripción · resumen rápido). Las fotos se suben con un toque o arrastrándolas; ★ la vuelve principal. Arriba te dice qué le falta. En *Opciones avanzadas*: **Duplicar** (para crear uno parecido rápido) y Eliminar. También *Nuevo producto* y *Marcas y categorías* (con el logo de cada marca).
- **Tienda**: WhatsApp, Instagram, correo, ubicación, horario, texto de portada, franja negra, frases de envío y retiro, y las políticas de envíos, garantías y devoluciones.

Los cambios aparecen en la tienda al recargarla. Si salís de una pantalla con cambios sin guardar, el panel te avisa.

## 3. Meta: compras reales con la API de conversiones

Las compras se envían desde el servidor (`api/compra.js`) cuando marcás *Vendido*, así Meta recibe solo ventas reales y con el monto cobrado.

1. **Events Manager → Game Thule → Configuración → API de conversiones → Generar token de acceso**. Copialo.
2. En Vercel: **Project → Settings → Environment Variables**, agregá:

| Nombre | Valor |
|---|---|
| `SUPABASE_URL` | la Project URL de Supabase |
| `SUPABASE_KEY` | la misma Publishable key de `config.js` |
| `META_ACCESS_TOKEN` | el token del paso 1 (es secreto: solo va aquí, nunca en `config.js`) |
| `META_TEST_EVENT_CODE` | opcional, solo mientras probás (código de *Probar eventos*, ej. `TEST12345`). Borralo después. |

3. **Deployments → ⋯ → Redeploy** para que tome las variables.

La compra solo se envía si el cliente aceptó el aviso de privacidad al hacer la cotización. Si no lo aceptó, la venta se registra igual pero no se envía a Meta (el panel lo indica).

## 4. Publicar en Vercel

**Opción A, con GitHub, sin terminal (se actualiza sola)**
1. Subí esta carpeta a un repositorio de GitHub, con `index.html` en la raíz.
2. vercel.com → *Add New… → Project* → importá el repositorio.
3. *Framework Preset*: **Other**. Dejá vacíos *Build Command* y *Output Directory*. *Deploy*.
4. Agregá las variables de la sección 3 y hacé *Redeploy*.

**Opción B, desde la terminal**
1. Instalá Node.js y luego `npm i -g vercel`.
2. En esta carpeta: `vercel` (respondé: Y · tu cuenta · N · `game-thule` · `./` · N), y para publicar: `vercel --prod`.

**Dominio propio**: *Settings → Domains* → agregá tu dominio y copiá los registros DNS que indique Vercel.

Enlace directo a un producto: `https://tu-sitio/#p-<id>`, por ejemplo `#p-thule-enroute-12l`.
Enlace directo a una marca (ideal para anuncios e Instagram): `https://tu-sitio/#marca-kop` o `#marca-thule`.

## 5. Meta Pixel (conjunto de datos “Game Thule”)

- ID en `config.js` → `metaPixel.id`. Para apagarlo: `id: ""`.
- Solo se carga si la persona toca **Aceptar** en el aviso de privacidad; la elección se cambia en el pie (“Preferencias de privacidad”).
- No se envían nombres, teléfonos ni correos. Solo datos del producto y un identificador anónimo del navegador.
- Para ver los eventos en la consola del navegador: `GamePixel.debug = true`.

| Evento | Tipo | Cuándo |
|---|---|---|
| PageView | estándar | Al cargar cada página |
| ViewContent | estándar | Al abrir la ficha de un producto |
| AddToCart | estándar | Al agregar al carrito (o sumar una unidad en el carrito) |
| RemoveFromCart | personalizado | Al quitar un artículo o restar una unidad |
| InitiateCheckout | estándar | Al tocar “Enviar cotización por WhatsApp” |
| Lead | estándar | En la página de gracias, una vez por cotización |
| Purchase | estándar (servidor) | Al marcar *Vendido* en el panel, con el monto real |
| Contact + WhatsAppClick | estándar + personalizado | Clic en cualquier botón de WhatsApp |
| CategoryView, FilterProducts | personalizados | Categorías y filtros |
| ProductImageClick | personalizado | Miniaturas y ampliar foto |
| ScrollDepth | personalizado | 25, 50, 75 y 100 % de la página |

Search y AddToWishlist no se usan porque la página no tiene buscador ni favoritos.

**Para probar**: Events Manager → *Probar eventos* → abrí el sitio, aceptá el aviso, agregá al carrito y enviá una cotización (verás AddToCart, InitiateCheckout y Lead). Para Purchase, poné el código en `META_TEST_EVENT_CODE`, marcá vendida esa cotización en el panel y aparece como evento del servidor.

## 6. Editar sin panel (respaldo)

> Con Supabase conectado no hace falta: todo se cambia en el panel. Lo de abajo es solo para antes de conectarlo.

Mientras no conectés Supabase, el catálogo se edita en `catalogo.js` (abrilo con un editor de texto). Arriba están las `marcas` (con su `logo`, por ejemplo `"marca/kop.png"`) y las `categorias`; cada producto lleva `marca` y `categoria`. Cada color es una variante con `color`, `muestra`, `sku`, `precio`, `descuento` (opcional, %), `existencias` y `fotos`. `precio: null` = “Precio a consultar”; `existencias: null` = “Disponibilidad por confirmar”; `existencias: 0` = agotado. Después de importar a Supabase, editá desde el panel: los cambios a `catalogo.js` ya no se ven.

## 7. Aviso por correo de cada cotización

Cada vez que un cliente toca **Enviar cotización por WhatsApp**, llega un correo con el número `GM-…`, los productos, colores, cantidades y el total. Lo envía `api/aviso.js` (en Vercel) usando **Resend** (gratis hasta 3 000 correos al mes).

1. Entrá a **resend.com** y creá una cuenta **con el mismo correo que va a recibir los avisos**.
2. **API Keys → Create API Key** (permiso *Sending access*). Copiá la clave (`re_…`).
3. En **Vercel → tu proyecto → Settings → Environment Variables** agregá:
   - `RESEND_API_KEY` = la clave `re_…`
   - `AVISO_CORREO` = el correo que recibe los avisos
   - `SUPABASE_URL` y `SUPABASE_KEY` (si no las pusiste ya en la sección 3)
4. **Deployments → ⋯ → Redeploy** para que tome las variables.
5. Volvé a ejecutar `supabase/schema.sql` completo en Supabase (agrega la función `tomar_aviso`).

> Sin dominio propio, Resend solo deja enviar al correo con el que creaste la cuenta. Para mandar a otros correos, verificá tu dominio en Resend → *Domains* y poné `AVISO_DE` = `GAMÉ <avisos@tudominio.com>`.
> Solo se avisan las cotizaciones guardadas en la base de datos (no las del catálogo de respaldo).

## 8. Marcas Yukon Outfitters y KOP

- Logos en `marca/` (`thule.webp`, `yukon.webp`, `kop.webp`). Se muestran en la sección **Nuestras marcas** (animada) y en el filtro del catálogo.
- Productos del inventario del 2/12/2026 en `catalogo.js`. Para cargarlos en la base de datos: Supabase → **SQL Editor** → pegá `supabase/yukon_kop.sql` completo → **Run**. No duplica nada si se ejecuta dos veces.
- Las fotos van en `fotos/yukon/…` y `fotos/kop/…`; después se asignan a cada color desde el panel.
- Vista previa sin tocar la base de datos: `tusitio.com/?vista=archivo`.


## Apartado de stock (2 horas)

Cuando un cliente envía su cotización, las unidades que pidió quedan **apartadas 2 horas**: la tienda deja de ofrecerlas a otros clientes (se ven como “Apartado”) y la base de datos rechaza cotizaciones que superen lo libre. Si en ese tiempo no se toca **Marcar vendido**, se liberan solas; no hace falta ningún proceso programado.

- Las existencias reales solo bajan al marcar vendido, igual que antes.
- En **Pedidos**, cada cotización muestra hasta qué hora tiene el stock apartado y un botón **Liberar ahora**. Cancelar la cotización también lo libera.
- En **Precios y stock** se ve cuántas unidades de cada color están apartadas.
- Los productos con disponibilidad “por confirmar” (existencias vacías) no se apartan.
- Se instala ejecutando `supabase/apartados.sql` en el SQL Editor de Supabase (después de `schema.sql`). Para cambiar las 2 horas, editá `interval '2 hours'` en ese archivo.

## Ventas y comisión

- La pestaña **Ventas** del panel muestra, por mes (hora de Costa Rica), las cotizaciones marcadas como **vendidas**: cantidad de ventas, artículos, monto cobrado, comisión y el detalle por marca y por venta.
- Solo cuenta lo que se marca con **Marcar vendido** en Pedidos. Si hay cotizaciones abiertas hace más de 24 horas, aparece un aviso amarillo.
- La comisión se configura ahí mismo: porcentaje del monto vendido o monto fijo por artículo. Se guarda en la tabla `ajustes_privados`, que solo pueden leer los administradores (la tabla `ajustes` es pública).
- **Descargar Excel (CSV)** baja el detalle del mes, una fila por artículo.
- Se instala ejecutando `supabase/ventas.sql` en el SQL Editor de Supabase.
- **Solo para dueños.** Al instalar `ventas.sql`, los administradores que ya existen quedan como dueños. Para agregar personal que atienda pedidos, precios y productos **sin** ver Ventas ni la comisión: creá el usuario en Supabase (Authentication → Users → Add user) y ejecutá las líneas del final de `supabase/ventas.sql` con su correo.
