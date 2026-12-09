-- =========================================================
-- GAMÉ · Thule: factura Thule Costa Rica del 30/10/2026
-- Solo corrige precios: precio en la página = columna Precio de la factura + 13 % IVA.
-- No cambia existencias. Agrega Surf Pads 30" y el par de correas Thule.
-- Se ocultan (activo = false) las barras, pies Evo y accesorios de rack.
-- Supabase → SQL Editor → New query → pegá TODO → Run. Se puede ejecutar más de una vez.
-- =========================================================

-- Mochilas, bolsos y organizadores: precio corregido
update public.variantes v set precio = x.precio
from (values ('3205497', 42940), ('3205498', 42940), ('3205205', 62150), ('3204832', 50850), ('3205451', 50850), ('3205041', 20340), ('3205037', 16950), ('3205038', 16950), ('3205217', 23048)) as x(sku, precio)
where v.sku = x.sku and v.producto_id like 'thule-%';

-- Thule Surf Pads Wide: 20" y 30"
update public.productos set modelo = 'Thule Surf Pads Wide', subtitulo = 'Almohadillas para llevar tablas de surf o SUP sobre barras anchas', secciones = '[{"titulo":"Descripción","texto":"Una manera rápida y fácil de transportar todo tipo de equipo de deportes acuáticos con seguridad y protección."},{"titulo":"Características","lista":["Espuma de alta densidad que protege tablas y botes durante el transporte","Superficie antideslizante integrada que mantiene la carga en su lugar","Cubierta de nailon 600D duradera y resistente a los rayos UV","Fácil de poner y quitar con cierre de gancho y bucle","Ideal para tablas de surf, SUP y windsurf","Para usar con correas Thule"]}]'::jsonb, detalles = '[["Capacidad","2 tablas"],["Se ajusta a","Thule WingBar Evo, SquareBar Evo y SlideBar"]]'::jsonb
where id = 'thule-surf-pads-wide-20';
update public.variantes set orden = 0, version = '20" (51 cm)', precio = 42940, fotos = '["fotos/thule-techo/surf-pads/845000-1.webp","fotos/thule-techo/surf-pads/845000-2.webp","fotos/thule-techo/surf-pads/845000-3.webp"]'::jsonb
where producto_id = 'thule-surf-pads-wide-20' and sku = '845000';
insert into public.variantes (producto_id, orden, version, sku, precio, existencias, fotos)
select 'thule-surf-pads-wide-20', 1, '30" (76 cm)', '846000', 51980, null, '["fotos/thule-techo/surf-pads/845000-1.webp","fotos/thule-techo/surf-pads/845000-2.webp","fotos/thule-techo/surf-pads/845000-3.webp"]'::jsonb
where not exists (select 1 from public.variantes where sku = '846000');

-- Thule Strap 275 cm (par) — nuevo
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('thule-strap-275', 'thule', 'accesorios', 'Thule Strap 275 cm (par)', 'Juego de 2 correas de carga de 275 cm', '[{"titulo":"Descripción","texto":"Correas resistentes para asegurar tu carga en las barras de techo: tablas, kayaks y equipo."}]'::jsonb, '[["Incluye","2 correas"],["Largo","275 cm"],["Resistencia","300 kg"],["Código Thule","524000"]]'::jsonb, 15, true)
on conflict (id) do nothing;
insert into public.variantes (producto_id, orden, color, muestra, sku, precio, existencias, fotos)
select 'thule-strap-275', 0, 'Negro', '#1c1c1e', '524000', 22600, null, '["fotos/thule-techo/strap/524000-1.webp"]'::jsonb
where not exists (select 1 from public.variantes where sku = '524000');

-- Ocultar barras, pies Evo y accesorios de rack (no se borran; se pueden reactivar en el panel)
update public.productos set activo = false
where id in ('thule-wingbar-evo', 'thule-evo-flush-rail', 'thule-evo-clamp', 'thule-oversize-rail-foot', 'thule-rain-gutter-9512', 'thule-bike-frame-adapter');
