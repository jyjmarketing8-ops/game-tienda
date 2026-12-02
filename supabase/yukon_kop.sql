-- =========================================================
-- GAMÉ · Agregar productos Yukon Outfitters y KOP (inventario 2/12/2026)
-- Supabase → SQL Editor → New query → pegá TODO → Run.
-- Se puede ejecutar más de una vez: no duplica productos ni pisa
-- cambios que hagas después en el panel.
-- =========================================================

-- Marcas (con logo)
insert into public.marcas (id, nombre, logo, orden) values
  ('thule', 'Thule', 'marca/thule.webp', 0),
  ('yukon', 'Yukon Outfitters', 'marca/yukon.webp', 1),
  ('kop', 'KOP', 'marca/kop.webp', 2)
on conflict (id) do update set nombre = excluded.nombre, logo = excluded.logo, orden = excluded.orden;

-- Categorías
insert into public.categorias (id, nombre, orden) values
  ('mochilas', 'Mochilas', 0),
  ('bolsos', 'Bolsos', 1),
  ('organizadores', 'Organizadores', 2),
  ('vasos', 'Vasos y botellas', 3),
  ('hieleras', 'Hieleras', 4),
  ('sillas', 'Sillas', 5),
  ('camping', 'Camping', 6),
  ('parrillas', 'Cocina y parrillas', 7),
  ('cajas', 'Cajas tácticas', 8),
  ('overland', 'Techo y vehículo', 9),
  ('proteccion', 'Protección solar', 10),
  ('accesorios', 'Accesorios', 11)
on conflict (id) do update set nombre = excluded.nombre, orden = excluded.orden;

-- Ocultar los productos KOP de ejemplo (sin precio ni existencias)
update public.productos set activo = false where id in ('kop-silla-plegable', 'kop-hielera-kamut-70qt', 'kop-parrilla', 'kop-string-light', 'kop-caja-tactica');

-- Productos nuevos (cada uno con sus colores / versiones)

-- Yukon Freedom Tumbler 20 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-freedom-tumbler-20oz', 'yukon', 'vasos', 'Yukon Freedom Tumbler 20 oz', 'Vaso térmico de acero inoxidable con tapa deslizante', '[]'::jsonb, '[["Capacidad","20 oz (591 ml)"],["Material","Acero inoxidable"],["Tapa","Deslizante, tinte UV"]]'::jsonb, 100, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro con dorado PVD","muestra":"#1c1c1e","sku":"MGYT20BLKG-PVD","precio":14800,"existencias":11,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt20blkgpvd-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Marigold","muestra":"#e9a23b","sku":"MGYT20MG","precio":14500,"existencias":5,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt20mg-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Soft Pink","muestra":"#efc3c9","sku":"MGYT2008","precio":14500,"existencias":2,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt2008-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Morado","muestra":"#6c4f8c","sku":"MGYT2004","precio":14000,"existencias":1,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt2004-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Tumbler 30 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-freedom-tumbler-30oz', 'yukon', 'vasos', 'Yukon Freedom Tumbler 30 oz', 'Vaso térmico grande con tapa deslizante', '[]'::jsonb, '[["Capacidad","30 oz (887 ml)"],["Material","Acero inoxidable"]]'::jsonb, 101, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maroon","muestra":"#6b1f2a","sku":"MGYT3004","precio":16000,"existencias":0,"fotos":["fotos/yukon/freedom-tumbler-30oz/mgyt3004-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Kings XK7 Camo","muestra":"#8a8064","sku":"MGYT30XK7","precio":16000,"existencias":0,"fotos":["fotos/yukon/freedom-tumbler-30oz/mgyt30xk7-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Double Pint 32 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-double-pint-32oz', 'yukon', 'vasos', 'Yukon Double Pint 32 oz', 'Vaso térmico de 32 oz con tapa deslizante', '[]'::jsonb, '[["Capacidad","32 oz (946 ml)"],["Material","Acero inoxidable"]]'::jsonb, 102, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Teal con cobre PVD","muestra":"#1d7377","sku":"YDP32TB-PVD","precio":23000,"existencias":6,"fotos":["fotos/yukon/double-pint-32oz/ydp32tbpvd-1.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-2.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Fit Forty 40 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-fit-forty-40oz', 'yukon', 'vasos', 'Yukon Fit Forty 40 oz', 'Vaso térmico de 40 oz con manija', '[]'::jsonb, '[["Capacidad","40 oz (1.18 L)"],["Material","Acero inoxidable"]]'::jsonb, 103, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro con dorado PVD","muestra":"#1c1c1e","sku":"YH40BLKG-PVD","precio":25000,"existencias":null,"fotos":["fotos/yukon/fit-forty-40oz/yh40blkgpvd-1.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-2.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-3.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Dorado","muestra":"#d4a937","sku":"YH40GLD","precio":25000,"existencias":null,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YH40NS","precio":25000,"existencias":null,"fotos":["fotos/yukon/fit-forty-40oz/yh40ns-1.webp","fotos/yukon/fit-forty-40oz/yh40ns-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Coffee Mug 16 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-freedom-mug-16oz', 'yukon', 'vasos', 'Yukon Freedom Coffee Mug 16 oz', 'Taza térmica para café con agarradera', '[]'::jsonb, '[["Capacidad","16 oz (473 ml)"],["Material","Acero inoxidable"]]'::jsonb, 104, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YOMG16OD","precio":18000,"existencias":null,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16od-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YOMG16BLK","precio":18000,"existencias":null,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16blk-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"YOMG16NB","precio":17500,"existencias":1,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16nb-1.webp","fotos/yukon/freedom-mug-16oz/yomg16nb-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Wine 10 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-freedom-wine-10oz', 'yukon', 'vasos', 'Yukon Freedom Wine 10 oz', 'Copa térmica sin tallo con tapa deslizante', '[]'::jsonb, '[["Capacidad","10 oz (296 ml)"],["Tapa","Deslizante, tinte UV"]]'::jsonb, 105, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maroon","muestra":"#6b1f2a","sku":"YOWT1003","precio":14000,"existencias":8,"fotos":["fotos/yukon/freedom-wine-10oz/yowt1003-1.webp","fotos/yukon/freedom-wine-10oz/yowt1003-2.webp","fotos/yukon/freedom-wine-10oz/yowt1003-3.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Seafoam","muestra":"#8fcfbf","sku":"YOWT10SF","precio":14000,"existencias":2,"fotos":["fotos/yukon/freedom-wine-10oz/yowt10sf-1.webp","fotos/yukon/freedom-wine-10oz/yowt10sf-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Fiesta Cup 591 ml
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-fiesta-cup', 'yukon', 'vasos', 'Yukon Fiesta Cup 591 ml', 'Vaso de acero inoxidable con tapa transparente', '[]'::jsonb, '[["Capacidad","591 ml (20 oz)"]]'::jsonb, 106, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Navy","muestra":"#22304f","sku":"YFC20NB","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20nb-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Shocking Pink","muestra":"#e0368a","sku":"YFC20SP","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20sp-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YFC20NS","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20ns-1.webp","fotos/yukon/fiesta-cup/yfc20ns-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Drink Cooler 4 en 1
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-drink-cooler-4en1', 'yukon', 'vasos', 'Yukon Drink Cooler 4 en 1', 'Enfriador para lata o botella que también es vaso de 12 oz', '[]'::jsonb, '[["Compatible con","Latas regulares, latas delgadas y botellas"],["Incluye","Vaso de 12 oz"]]'::jsonb, 107, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"Y41NS","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41ns-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"Y41BLK","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41blk-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"UV Black Leopard","muestra":"#3a3536","sku":"Y41UVBL","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41uvbl-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Gold Leopard","muestra":"#c9a050","sku":"Y41GDL","precio":17000,"existencias":2,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Highline Flask 9 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-highliner-flask-9oz', 'yukon', 'vasos', 'Yukon Highline Flask 9 oz', 'Petaca de acero inoxidable con tapa de rosca', '[]'::jsonb, '[["Capacidad","9 oz (266 ml)"]]'::jsonb, 108, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YF09BLK","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09blk-1.webp","fotos/yukon/highliner-flask-9oz/yf09blk-2.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YF09GB","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09gb-1.webp","fotos/yukon/highliner-flask-9oz/yf09gb-2.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Negro con cobre PVD","muestra":"#2b2420","sku":"YF09BLKC-PVD","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09blkcpvd-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Surge Water Bottle 32 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-surge-32oz', 'yukon', 'vasos', 'Yukon Surge Water Bottle 32 oz', 'Botella térmica de acero inoxidable con tapa de rosca', '[]'::jsonb, '[["Capacidad","32 oz (946 ml)"],["Material","Acero inoxidable"]]'::jsonb, 109, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Blanco","muestra":"#f1f0ec","sku":"YSB32WHT","precio":26000,"existencias":4,"fotos":["fotos/yukon/surge-32oz/ysb32wht-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YSB32NS","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32ns-1.webp","fotos/yukon/surge-32oz/ysb32ns-2.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"YSB32NB","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32nb-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"UV Black Leopard","muestra":"#3a3536","sku":"YSB32UVBL","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32uvbl-1.webp"],"detalles":[]},{"orden":4,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YSB32BLK","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32blk-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Water Bottle 24 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-botella-24oz', 'yukon', 'vasos', 'Yukon Water Bottle 24 oz', 'Botella térmica con tapa negra de rosca', '[]'::jsonb, '[["Capacidad","24 oz (710 ml)"]]'::jsonb, 110, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Dorado","muestra":"#d4a937","sku":"YWB24GOLD","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24gold-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Blanco","muestra":"#f1f0ec","sku":"YWB24WHT","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24wht-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Shocking Pink","muestra":"#e0368a","sku":"YWB24SP","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24sp-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YWB24BLK","precio":26000,"existencias":0,"fotos":["fotos/yukon/botella-24oz/ywb24blk-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Botella para niños 16 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-botella-ninos-16oz', 'yukon', 'vasos', 'Yukon Botella para niños 16 oz', 'Tapa con pajilla y base de silicona', '[]'::jsonb, '[["Capacidad","16 oz (473 ml)"],["Material","Acero inoxidable"]]'::jsonb, 111, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Navy","muestra":"#22304f","sku":"YKB16NB","precio":16000,"existencias":1,"fotos":["fotos/yukon/botella-ninos-16oz/ykb16nb-1.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-2.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Lunch Box Cooler
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-lunch-box-cooler', 'yukon', 'hieleras', 'Yukon Lunch Box Cooler', 'Lonchera térmica para 8 latas', '[]'::jsonb, '[["Capacidad","8 latas"]]'::jsonb, 112, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab / Earth","muestra":"#6b6847","sku":"MGDYC84","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc84-1.webp","fotos/yukon/lunch-box-cooler/mgdyc84-2.webp","fotos/yukon/lunch-box-cooler/mgdyc84-3.webp","fotos/yukon/lunch-box-cooler/mgdyc84-4.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Gris / negro","muestra":"#6b6b6b","sku":"MGDYC83","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc83-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"MGDYC85","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc85-1.webp","fotos/yukon/lunch-box-cooler/mgdyc85-2.webp","fotos/yukon/lunch-box-cooler/mgdyc85-3.webp","fotos/yukon/lunch-box-cooler/mgdyc85-4.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon 30 Can Tech Cooler
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-30-can-tech-cooler', 'yukon', 'hieleras', 'Yukon 30 Can Tech Cooler', 'Bolso térmico para 30 latas', '[]'::jsonb, '[["Capacidad","30 latas"]]'::jsonb, 113, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Mossy Oak Bottomland","muestra":"#6f5d42","sku":"MG30CTSCMOB","precio":110800,"existencias":0,"fotos":["fotos/yukon/30-can-tech-cooler/mg30ctscmob-1.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-2.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-3.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-4.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Round Cooler 20 qt
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-cooler-bucket-20', 'yukon', 'hieleras', 'Yukon Round Cooler 20 qt', 'Hielera cilíndrica tipo balde', '[]'::jsonb, '[["Capacidad","20 cuartos"]]'::jsonb, 114, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Charcoal","muestra":"#3a3b3d","sku":"MGYRHC2005","precio":135600,"existencias":0,"fotos":["fotos/yukon/cooler-bucket-20/mgyrhc2005-1.webp","fotos/yukon/cooler-bucket-20/mgyrhc2005-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Alpha Backpack
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-alpha-backpack', 'yukon', 'mochilas', 'Yukon Alpha Backpack', 'Mochila táctica', '[]'::jsonb, '[]'::jsonb, 115, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Coyote / Foliage","muestra":"#8a7457","sku":"MG-5033TT","precio":67800,"existencias":1,"fotos":["fotos/yukon/alpha-backpack/mg5033tt-1.webp","fotos/yukon/alpha-backpack/mg5033tt-2.webp","fotos/yukon/alpha-backpack/mg5033tt-3.webp","fotos/yukon/alpha-backpack/mg5033tt-4.webp","fotos/yukon/alpha-backpack/mg5033tt-5.webp"],"detalles":[["Carga","Hasta 30 kg"]]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"MG-5033","precio":63000,"existencias":1,"fotos":["fotos/yukon/alpha-backpack/mg5033-1.webp","fotos/yukon/alpha-backpack/mg5033-2.webp","fotos/yukon/alpha-backpack/mg5033-3.webp","fotos/yukon/alpha-backpack/mg5033-4.webp","fotos/yukon/alpha-backpack/mg5033-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Overwatch Sling Pack
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-overwatch-sling', 'yukon', 'bolsos', 'Yukon Overwatch Sling Pack', 'Bolso cruzado táctico', '[]'::jsonb, '[]'::jsonb, 116, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Coyote / Foliage","muestra":"#8a7457","sku":"MG-5032TT","precio":60000,"existencias":0,"fotos":["fotos/yukon/overwatch-sling/mg5032tt-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Folding Camp Chair
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-camp-chair', 'yukon', 'sillas', 'Yukon Folding Camp Chair', 'Silla plegable para acampar', '[]'::jsonb, '[]'::jsonb, 117, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul / gris","muestra":"#3e6aa8","sku":"YCC8104BG","precio":40000,"existencias":0,"fotos":["fotos/yukon/camp-chair/ycc8104bg-1.webp","fotos/yukon/camp-chair/ycc8104bg-2.webp","fotos/yukon/camp-chair/ycc8104bg-3.webp","fotos/yukon/camp-chair/ycc8104bg-4.webp","fotos/yukon/camp-chair/ycc8104bg-5.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Vintage Camo","muestra":"#6f6a4e","sku":"YCC8103VC","precio":40000,"existencias":0,"fotos":["fotos/yukon/camp-chair/ycc8103vc-1.webp","fotos/yukon/camp-chair/ycc8103vc-2.webp","fotos/yukon/camp-chair/ycc8103vc-3.webp","fotos/yukon/camp-chair/ycc8103vc-4.webp","fotos/yukon/camp-chair/ycc8103vc-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Sherpa Blanket
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-sherpa-blanket', 'yukon', 'camping', 'Yukon Sherpa Blanket', 'Cobija forrada en sherpa', '[]'::jsonb, '[["Medidas","50\" x 60\" (127 x 152 cm)"]]'::jsonb, 118, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maya Festival","muestra":"#a0473a","sku":"MGYSB8029","precio":32000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Pour Over Coffee
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-pour-over', 'yukon', 'parrillas', 'Yukon Pour Over Coffee', 'Chorreador de café para el campo o la casa', '[]'::jsonb, '[]'::jsonb, 119, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YPC23DRB","precio":14800,"existencias":1,"fotos":["fotos/yukon/pour-over/ypc23drb-1.webp","fotos/yukon/pour-over/ypc23drb-2.webp","fotos/yukon/pour-over/ypc23drb-3.webp","fotos/yukon/pour-over/ypc23drb-4.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Charcoal Starter
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-charcoal-starter', 'yukon', 'parrillas', 'Yukon Charcoal Starter', 'Chimenea para encender carbón', '[]'::jsonb, '[]'::jsonb, 120, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"MGBBQCS1","precio":16500,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Neck Gaiter
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-neck-gaiter', 'yukon', 'proteccion', 'Yukon Neck Gaiter', 'Cuello multiuso con protección solar SPF 50', '[]'::jsonb, '[["Protección","SPF 50"],["Material","Poli-Spandex Polar Tech PowerDry"]]'::jsonb, 121, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Aztec","muestra":"#a0473a","sku":"MGYNG816","precio":6000,"existencias":null,"fotos":["fotos/yukon/neck-gaiter/mgyng816-1.webp","fotos/yukon/neck-gaiter/mgyng816-2.webp","fotos/yukon/neck-gaiter/mgyng816-3.webp","fotos/yukon/neck-gaiter/mgyng816-4.webp","fotos/yukon/neck-gaiter/mgyng816-5.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"MGYNG813","precio":6000,"existencias":null,"fotos":["fotos/yukon/neck-gaiter/mgyng813-1.webp","fotos/yukon/neck-gaiter/mgyng813-2.webp","fotos/yukon/neck-gaiter/mgyng813-3.webp","fotos/yukon/neck-gaiter/mgyng813-4.webp","fotos/yukon/neck-gaiter/mgyng813-5.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Otro diseño","muestra":null,"sku":"MGYNG820","precio":6000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Arm Sleeves
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-arm-sleeves', 'yukon', 'proteccion', 'Yukon Arm Sleeves', 'Mangas para brazos con protección solar SPF 50', '[]'::jsonb, '[["Protección","SPF 50"],["Colores","Te confirmamos los colores disponibles por WhatsApp"]]'::jsonb, 122, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Colores surtidos","muestra":null,"sku":"MGYAS804","precio":6000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Dog Bowl 64 oz
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-dog-bowl-64oz', 'yukon', 'accesorios', 'Yukon Dog Bowl 64 oz', 'Plato de acero inoxidable para mascota', '[]'::jsonb, '[["Capacidad","64 oz (1.9 L)"]]'::jsonb, 123, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"MG64DB-DRB","precio":21000,"existencias":2,"fotos":["fotos/yukon/dog-bowl-64oz/mg64dbdrb-1.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-2.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Repuestos para vasos
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-repuestos-vasos', 'yukon', 'accesorios', 'Yukon Repuestos para vasos', 'Agarraderas y tapas de repuesto', '[]'::jsonb, '[]'::jsonb, 124, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":"Agarradera 20 oz","color":"Negro","muestra":"#1c1c1e","sku":"MGTH201","precio":6400,"existencias":1,"fotos":["fotos/yukon/repuestos-vasos/mgth201-1.webp"],"detalles":[]},{"orden":1,"version":"Agarradera 30 oz","color":"Negro","muestra":"#1c1c1e","sku":"MGTH301","precio":6400,"existencias":2,"fotos":["fotos/yukon/repuestos-vasos/mgth301-1.webp"],"detalles":[]},{"orden":2,"version":"Tapa 20 oz","color":"Smoke","muestra":"#4a4a4a","sku":"MGL2001SM","precio":6400,"existencias":3,"fotos":["fotos/yukon/repuestos-vasos/mgl2001sm-1.webp"],"detalles":[]},{"orden":3,"version":"Tapa 16 · 30 · 32 oz","color":"Smoke","muestra":"#4a4a4a","sku":"MGL3001SM","precio":6400,"existencias":1,"fotos":["fotos/yukon/repuestos-vasos/mgl3001sm-1.webp"],"detalles":[["Compatible con","Coffee Mug 16 oz, Tumbler 30 oz y Double Pint 32 oz"]]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Set de cepillos
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-cepillos', 'yukon', 'accesorios', 'Yukon Set de cepillos', 'Para limpiar botellas y pajillas', '[]'::jsonb, '[]'::jsonb, 125, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul / gris","muestra":"#5b7a99","sku":"YBS12BG","precio":5950,"existencias":1,"fotos":["fotos/yukon/cepillos/ybs12bg-1.webp","fotos/yukon/cepillos/ybs12bg-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Parches con velcro
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-parches', 'yukon', 'accesorios', 'Yukon Parches con velcro', 'Diseños variados', '[]'::jsonb, '[]'::jsonb, 126, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"519","precio":3500,"existencias":3,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Grabado láser de nombre
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('yukon-grabado-laser', 'yukon', 'accesorios', 'Grabado láser de nombre', 'Personalizá tu vaso Yukon con tu nombre', '[{"titulo":"Descripción","texto":"Agregalo junto a tu vaso o botella Yukon y escribinos por WhatsApp el nombre que querés grabar."}]'::jsonb, '[]'::jsonb, 127, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"GRABNOM","precio":3500,"existencias":null,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Tactical Box 105 L
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-tactical-box-105l', 'kop', 'cajas', 'KOP Tactical Box 105 L', 'Caja hermética con cerradura bloqueable', '[]'::jsonb, '[["Capacidad","105 L"],["Cierre","Hermético, con tapón de drenaje"],["Seguridad","Cerradura bloqueable"]]'::jsonb, 128, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPTB-000712","precio":152900,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Arena","muestra":"#c8b48f","sku":"KPTB-000736","precio":152900,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Tactical Box 95 L
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-tactical-box-95l', 'kop', 'cajas', 'KOP Tactical Box 95 L', 'Caja táctica para equipo y viajes', '[]'::jsonb, '[["Capacidad","95 L"],["Medidas","120 x 48 x 29 cm"]]'::jsonb, 129, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPTB-000798","precio":180900,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Olive","muestra":"#5d6046","sku":"KPTB-000774","precio":180900,"existencias":0,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Arena","muestra":"#c8b48f","sku":"KPTB-000781","precio":180900,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Lid Pockets Tactical Box 95 L
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-tactical-box-lid-pockets', 'kop', 'cajas', 'KOP Lid Pockets Tactical Box 95 L', 'Bolsos organizadores para la tapa de la caja', '[]'::jsonb, '[]'::jsonb, 130, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"KPTB-000811","precio":80000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Durika 45 QT
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-durika-45qt', 'kop', 'hieleras', 'KOP Durika 45 QT', 'Hielera rígida', '[]'::jsonb, '[["Capacidad","45 QT (42.6 L)"]]'::jsonb, 131, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Ocean","muestra":"#2f6f8f","sku":"KPCL-002655","precio":145000,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Naranja","muestra":"#e86a2b","sku":"KPCL-002662","precio":145000,"existencias":1,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Arena","muestra":"#c8b48f","sku":"KPCL-002679","precio":145000,"existencias":1,"fotos":[],"detalles":[]},{"orden":3,"version":null,"color":"Amarillo","muestra":"#f2c230","sku":"KPCL-002686","precio":145000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Durika 20 QT
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-durika-20qt', 'kop', 'hieleras', 'KOP Durika 20 QT', 'Hielera rígida compacta', '[]'::jsonb, '[["Capacidad","20 QT (18.9 L)"]]'::jsonb, 132, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Naranja","muestra":"#e86a2b","sku":"KPCL-002617","precio":99000,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Amarillo","muestra":"#f2c230","sku":"KPCL-002648","precio":99000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Durika Slim 20 QT
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-durika-slim-20qt', 'kop', 'hieleras', 'KOP Durika Slim 20 QT', 'Hielera rígida de perfil delgado', '[]'::jsonb, '[["Capacidad","20 QT (18.9 L)"]]'::jsonb, 133, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Ocean","muestra":"#2f6f8f","sku":"KPCL-002624","precio":95000,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Naranja","muestra":"#e86a2b","sku":"KPCL-002587","precio":95000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Kamuk AT 70 QT
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-kamuk-70qt', 'kop', 'hieleras', 'KOP Kamuk AT 70 QT', 'Hielera rígida de 70 cuartos', '[]'::jsonb, '[["Capacidad","70 QT (66 L)"]]'::jsonb, 134, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Amarillo","muestra":"#f2c230","sku":"1486","precio":195000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Chair Comfort
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-chair-comfort', 'kop', 'sillas', 'KOP Chair Comfort', 'Silla plegable acolchada', '[]'::jsonb, '[["Soporta","Hasta 150 kg"],["Garantía","6 meses"]]'::jsonb, 135, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPCH-002105","precio":55000,"existencias":3,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Vino","muestra":"#7a2433","sku":"KPCH-0001","precio":55000,"existencias":3,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Azul marino","muestra":"#22304f","sku":"KPCH-0002","precio":58000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Chair Vortex
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-chair-vortex', 'kop', 'sillas', 'KOP Chair Vortex', 'Silla de campamento', '[]'::jsonb, '[]'::jsonb, 136, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPCH-002488","precio":65000,"existencias":3,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Olive","muestra":"#5d6046","sku":"KPCH-002495","precio":65000,"existencias":4,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Chair Terra
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-chair-terra', 'kop', 'sillas', 'KOP Chair Terra', 'Silla baja con brazos de madera', '[]'::jsonb, '[]'::jsonb, 137, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"KPCH-002471","precio":64900,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Grill Firebox
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-firebox', 'kop', 'parrillas', 'KOP Grill Firebox', 'Parrilla portátil', '[]'::jsonb, '[]'::jsonb, 138, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":"Carbón","color":null,"muestra":null,"sku":"KPGR-002501","precio":30000,"existencias":3,"fotos":[],"detalles":[]},{"orden":1,"version":"Gas butano","color":null,"muestra":null,"sku":"KPGR-002518","precio":35000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Cook Set
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-cook-set', 'kop', 'parrillas', 'KOP Cook Set', 'Set de ollas para camping', '[]'::jsonb, '[]'::jsonb, 139, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":"2 personas","color":null,"muestra":null,"sku":"KPCG-002525","precio":22900,"existencias":2,"fotos":[],"detalles":[]},{"orden":1,"version":"4 personas","color":null,"muestra":null,"sku":"KPCG-002532","precio":29900,"existencias":2,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Eolic Camping Fan
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-camping-fan-eolic', 'kop', 'camping', 'KOP Eolic Camping Fan', 'Ventilador recargable para acampar', '[]'::jsonb, '[["Batería","20 Ah"]]'::jsonb, 140, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"KPAC-03003","precio":34900,"existencias":5,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Mesa plegable Ditkevi
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-ditkevi-table', 'kop', 'camping', 'KOP Mesa plegable Ditkevi', 'Mesa de aluminio con patas ajustables', '[]'::jsonb, '[["Medidas","67 x 121 cm"],["Material","Aluminio"],["Incluye","Bolso de viaje"]]'::jsonb, 141, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPFT-002204","precio":79900,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Hammock
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-hammock', 'kop', 'camping', 'KOP Hammock', 'Hamaca para camping', '[]'::jsonb, '[]'::jsonb, 142, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul / Amarillo","muestra":"#2f6f8f","sku":"1443","precio":16900,"existencias":2,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Rosado / Gris","muestra":"#d98ea0","sku":"KPAC-002402","precio":16900,"existencias":3,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Inflatable Pillow
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-inflatable-pillow', 'kop', 'camping', 'KOP Inflatable Pillow', 'Almohada inflable', '[]'::jsonb, '[]'::jsonb, 143, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul","muestra":"#2f6f8f","sku":"KPAC-000088","precio":14900,"existencias":3,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Golf Umbrella
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-golf-umbrella', 'kop', 'camping', 'KOP Golf Umbrella', 'Sombrilla grande de 1.3 m', '[]'::jsonb, '[["Diámetro","1.3 m"]]'::jsonb, 144, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Amarillo","muestra":"#f2c230","sku":"KPMR-002969","precio":9000,"existencias":4,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Azul","muestra":"#2f6f8f","sku":"KPMR-000262","precio":9000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Nomadic Vacuum Backpack
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-nomadic-vacuum-backpack', 'kop', 'mochilas', 'KOP Nomadic Vacuum Backpack', 'Mochila expandible al vacío con bomba de aire', '[]'::jsonb, '[["Capacidad","30 a 60 L"],["Material","Repelente al agua"],["Incluye","Bomba de aire"]]'::jsonb, 145, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Índigo","muestra":"#33407a","sku":"KPBP-900001","precio":69900,"existencias":2,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Tienda de techo Chirripó
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-chirripo-hardshell', 'kop', 'overland', 'KOP Tienda de techo Chirripó', 'Hardshell para 1 a 2 personas', '[]'::jsonb, '[["Capacidad","1 a 2 personas"],["Ancho","1.33 m"],["Peso","83 kg"],["Incluye","Colchón de alta densidad, escalera telescópica y zapatera"]]'::jsonb, 146, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Caramel","muestra":"#b0814f","sku":"KPRT-001191","precio":1299900,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Tienda de techo Irazú
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-irazu-tent', 'kop', 'overland', 'KOP Tienda de techo Irazú', 'Para 3 a 4 personas', '[]'::jsonb, '[["Capacidad","3 a 4 personas"],["Ancho","1.65 m"],["Estructura","Aluminio"],["Incluye","Colchón, escalera telescópica y zapatera"]]'::jsonb, 147, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul","muestra":"#2f6f8f","sku":"KPTN-00006","precio":849900,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Toldo lateral SS 2.0 x 2.5 m
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-awning-ss', 'kop', 'overland', 'KOP Toldo lateral SS 2.0 x 2.5 m', 'Toldo para vehículo con luz LED', '[]'::jsonb, '[["Medidas","2.0 x 2.5 m"],["Lona","100 % impermeable, protección UV"],["Incluye","Luz LED y bolso de lona negro"]]'::jsonb, 148, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"KPAW-000903","precio":145000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Water Tank Hydro-Go 36 L
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-hydro-go-36l', 'kop', 'overland', 'KOP Water Tank Hydro-Go 36 L', 'Tanque de agua portátil con bomba 12 V', '[]'::jsonb, '[["Capacidad","36 L"],["Bomba","12 V"],["Manguera","5 m"]]'::jsonb, 149, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KPWT-002549","precio":239900,"existencias":1,"fotos":[],"detalles":[]},{"orden":1,"version":null,"color":"Verde","muestra":"#4f6b3a","sku":"KPWT-002563","precio":239900,"existencias":1,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Arena","muestra":"#c8b48f","sku":"KPWT-002556","precio":239900,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- KOP Cover Front Seat
with nuevo as (
  insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
  values ('kop-cover-front-seat', 'kop', 'overland', 'KOP Cover Front Seat', 'Cobertores para asientos delanteros (par)', '[]'::jsonb, '[]'::jsonb, 150, true)
  on conflict (id) do nothing returning id)
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select nuevo.id, v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from nuevo, jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"KCOF-0001","precio":97000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Fotos: si los productos ya existían sin fotos, se las agrega
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-20oz/mgyt20blkgpvd-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-20oz' and sku = 'MGYT20BLKG-PVD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-20oz/mgyt20mg-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-20oz' and sku = 'MGYT20MG' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-20oz/mgyt2008-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-20oz' and sku = 'MGYT2008' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-20oz/mgyt2004-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-20oz' and sku = 'MGYT2004' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-30oz/mgyt3004-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-30oz' and sku = 'MGYT3004' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-tumbler-30oz/mgyt30xk7-1.webp"]'::jsonb where producto_id = 'yukon-freedom-tumbler-30oz' and sku = 'MGYT30XK7' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/double-pint-32oz/ydp32tbpvd-1.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-2.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-3.webp"]'::jsonb where producto_id = 'yukon-double-pint-32oz' and sku = 'YDP32TB-PVD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/fit-forty-40oz/yh40blkgpvd-1.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-2.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-3.webp"]'::jsonb where producto_id = 'yukon-fit-forty-40oz' and sku = 'YH40BLKG-PVD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/fit-forty-40oz/yh40ns-1.webp","fotos/yukon/fit-forty-40oz/yh40ns-2.webp"]'::jsonb where producto_id = 'yukon-fit-forty-40oz' and sku = 'YH40NS' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-mug-16oz/yomg16od-1.webp"]'::jsonb where producto_id = 'yukon-freedom-mug-16oz' and sku = 'YOMG16OD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-mug-16oz/yomg16blk-1.webp"]'::jsonb where producto_id = 'yukon-freedom-mug-16oz' and sku = 'YOMG16BLK' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-mug-16oz/yomg16nb-1.webp","fotos/yukon/freedom-mug-16oz/yomg16nb-2.webp"]'::jsonb where producto_id = 'yukon-freedom-mug-16oz' and sku = 'YOMG16NB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-wine-10oz/yowt1003-1.webp","fotos/yukon/freedom-wine-10oz/yowt1003-2.webp","fotos/yukon/freedom-wine-10oz/yowt1003-3.webp"]'::jsonb where producto_id = 'yukon-freedom-wine-10oz' and sku = 'YOWT1003' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/freedom-wine-10oz/yowt10sf-1.webp","fotos/yukon/freedom-wine-10oz/yowt10sf-2.webp"]'::jsonb where producto_id = 'yukon-freedom-wine-10oz' and sku = 'YOWT10SF' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/fiesta-cup/yfc20nb-1.webp"]'::jsonb where producto_id = 'yukon-fiesta-cup' and sku = 'YFC20NB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/fiesta-cup/yfc20sp-1.webp"]'::jsonb where producto_id = 'yukon-fiesta-cup' and sku = 'YFC20SP' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/fiesta-cup/yfc20ns-1.webp","fotos/yukon/fiesta-cup/yfc20ns-2.webp"]'::jsonb where producto_id = 'yukon-fiesta-cup' and sku = 'YFC20NS' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/drink-cooler-4en1/y41ns-1.webp"]'::jsonb where producto_id = 'yukon-drink-cooler-4en1' and sku = 'Y41NS' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/drink-cooler-4en1/y41blk-1.webp"]'::jsonb where producto_id = 'yukon-drink-cooler-4en1' and sku = 'Y41BLK' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/drink-cooler-4en1/y41uvbl-1.webp"]'::jsonb where producto_id = 'yukon-drink-cooler-4en1' and sku = 'Y41UVBL' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/highliner-flask-9oz/yf09blk-1.webp","fotos/yukon/highliner-flask-9oz/yf09blk-2.webp"]'::jsonb where producto_id = 'yukon-highliner-flask-9oz' and sku = 'YF09BLK' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/highliner-flask-9oz/yf09gb-1.webp","fotos/yukon/highliner-flask-9oz/yf09gb-2.webp"]'::jsonb where producto_id = 'yukon-highliner-flask-9oz' and sku = 'YF09GB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/highliner-flask-9oz/yf09blkcpvd-1.webp"]'::jsonb where producto_id = 'yukon-highliner-flask-9oz' and sku = 'YF09BLKC-PVD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/surge-32oz/ysb32wht-1.webp"]'::jsonb where producto_id = 'yukon-surge-32oz' and sku = 'YSB32WHT' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/surge-32oz/ysb32ns-1.webp","fotos/yukon/surge-32oz/ysb32ns-2.webp"]'::jsonb where producto_id = 'yukon-surge-32oz' and sku = 'YSB32NS' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/surge-32oz/ysb32nb-1.webp"]'::jsonb where producto_id = 'yukon-surge-32oz' and sku = 'YSB32NB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/surge-32oz/ysb32uvbl-1.webp"]'::jsonb where producto_id = 'yukon-surge-32oz' and sku = 'YSB32UVBL' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/surge-32oz/ysb32blk-1.webp"]'::jsonb where producto_id = 'yukon-surge-32oz' and sku = 'YSB32BLK' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/botella-24oz/ywb24gold-1.webp"]'::jsonb where producto_id = 'yukon-botella-24oz' and sku = 'YWB24GOLD' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/botella-24oz/ywb24wht-1.webp"]'::jsonb where producto_id = 'yukon-botella-24oz' and sku = 'YWB24WHT' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/botella-24oz/ywb24sp-1.webp"]'::jsonb where producto_id = 'yukon-botella-24oz' and sku = 'YWB24SP' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/botella-24oz/ywb24blk-1.webp"]'::jsonb where producto_id = 'yukon-botella-24oz' and sku = 'YWB24BLK' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/botella-ninos-16oz/ykb16nb-1.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-2.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-3.webp"]'::jsonb where producto_id = 'yukon-botella-ninos-16oz' and sku = 'YKB16NB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/lunch-box-cooler/mgdyc84-1.webp","fotos/yukon/lunch-box-cooler/mgdyc84-2.webp","fotos/yukon/lunch-box-cooler/mgdyc84-3.webp","fotos/yukon/lunch-box-cooler/mgdyc84-4.webp"]'::jsonb where producto_id = 'yukon-lunch-box-cooler' and sku = 'MGDYC84' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/lunch-box-cooler/mgdyc83-1.webp"]'::jsonb where producto_id = 'yukon-lunch-box-cooler' and sku = 'MGDYC83' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/lunch-box-cooler/mgdyc85-1.webp","fotos/yukon/lunch-box-cooler/mgdyc85-2.webp","fotos/yukon/lunch-box-cooler/mgdyc85-3.webp","fotos/yukon/lunch-box-cooler/mgdyc85-4.webp"]'::jsonb where producto_id = 'yukon-lunch-box-cooler' and sku = 'MGDYC85' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/30-can-tech-cooler/mg30ctscmob-1.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-2.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-3.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-4.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-5.webp"]'::jsonb where producto_id = 'yukon-30-can-tech-cooler' and sku = 'MG30CTSCMOB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/cooler-bucket-20/mgyrhc2005-1.webp","fotos/yukon/cooler-bucket-20/mgyrhc2005-2.webp"]'::jsonb where producto_id = 'yukon-cooler-bucket-20' and sku = 'MGYRHC2005' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/alpha-backpack/mg5033tt-1.webp","fotos/yukon/alpha-backpack/mg5033tt-2.webp","fotos/yukon/alpha-backpack/mg5033tt-3.webp","fotos/yukon/alpha-backpack/mg5033tt-4.webp","fotos/yukon/alpha-backpack/mg5033tt-5.webp"]'::jsonb where producto_id = 'yukon-alpha-backpack' and sku = 'MG-5033TT' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/alpha-backpack/mg5033-1.webp","fotos/yukon/alpha-backpack/mg5033-2.webp","fotos/yukon/alpha-backpack/mg5033-3.webp","fotos/yukon/alpha-backpack/mg5033-4.webp","fotos/yukon/alpha-backpack/mg5033-5.webp"]'::jsonb where producto_id = 'yukon-alpha-backpack' and sku = 'MG-5033' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/overwatch-sling/mg5032tt-1.webp"]'::jsonb where producto_id = 'yukon-overwatch-sling' and sku = 'MG-5032TT' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/camp-chair/ycc8104bg-1.webp","fotos/yukon/camp-chair/ycc8104bg-2.webp","fotos/yukon/camp-chair/ycc8104bg-3.webp","fotos/yukon/camp-chair/ycc8104bg-4.webp","fotos/yukon/camp-chair/ycc8104bg-5.webp"]'::jsonb where producto_id = 'yukon-camp-chair' and sku = 'YCC8104BG' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/camp-chair/ycc8103vc-1.webp","fotos/yukon/camp-chair/ycc8103vc-2.webp","fotos/yukon/camp-chair/ycc8103vc-3.webp","fotos/yukon/camp-chair/ycc8103vc-4.webp","fotos/yukon/camp-chair/ycc8103vc-5.webp"]'::jsonb where producto_id = 'yukon-camp-chair' and sku = 'YCC8103VC' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/pour-over/ypc23drb-1.webp","fotos/yukon/pour-over/ypc23drb-2.webp","fotos/yukon/pour-over/ypc23drb-3.webp","fotos/yukon/pour-over/ypc23drb-4.webp"]'::jsonb where producto_id = 'yukon-pour-over' and sku = 'YPC23DRB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/neck-gaiter/mgyng816-1.webp","fotos/yukon/neck-gaiter/mgyng816-2.webp","fotos/yukon/neck-gaiter/mgyng816-3.webp","fotos/yukon/neck-gaiter/mgyng816-4.webp","fotos/yukon/neck-gaiter/mgyng816-5.webp"]'::jsonb where producto_id = 'yukon-neck-gaiter' and sku = 'MGYNG816' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/neck-gaiter/mgyng813-1.webp","fotos/yukon/neck-gaiter/mgyng813-2.webp","fotos/yukon/neck-gaiter/mgyng813-3.webp","fotos/yukon/neck-gaiter/mgyng813-4.webp","fotos/yukon/neck-gaiter/mgyng813-5.webp"]'::jsonb where producto_id = 'yukon-neck-gaiter' and sku = 'MGYNG813' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/dog-bowl-64oz/mg64dbdrb-1.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-2.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-3.webp"]'::jsonb where producto_id = 'yukon-dog-bowl-64oz' and sku = 'MG64DB-DRB' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/repuestos-vasos/mgth201-1.webp"]'::jsonb where producto_id = 'yukon-repuestos-vasos' and sku = 'MGTH201' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/repuestos-vasos/mgth301-1.webp"]'::jsonb where producto_id = 'yukon-repuestos-vasos' and sku = 'MGTH301' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/repuestos-vasos/mgl2001sm-1.webp"]'::jsonb where producto_id = 'yukon-repuestos-vasos' and sku = 'MGL2001SM' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/repuestos-vasos/mgl3001sm-1.webp"]'::jsonb where producto_id = 'yukon-repuestos-vasos' and sku = 'MGL3001SM' and fotos = '[]'::jsonb;
update public.variantes set fotos = '["fotos/yukon/cepillos/ybs12bg-1.webp","fotos/yukon/cepillos/ybs12bg-2.webp"]'::jsonb where producto_id = 'yukon-cepillos' and sku = 'YBS12BG' and fotos = '[]'::jsonb;

notify pgrst, 'reload schema';
