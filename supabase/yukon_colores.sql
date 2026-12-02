-- =========================================================
-- GAMÉ · Yukon ordenado por color (cada color = su opción y sus fotos)
-- Supabase → SQL Editor → New query → pegá TODO → Run.
-- Reemplaza los colores/existencias de los productos Yukon por los del
-- inventario. Las cotizaciones ya hechas no se tocan.
-- =========================================================
begin;
delete from public.productos where marca = 'yukon' and id not in ('yukon-freedom-tumbler-20oz', 'yukon-freedom-tumbler-30oz', 'yukon-double-pint-32oz', 'yukon-fit-forty-40oz', 'yukon-freedom-mug-16oz', 'yukon-freedom-wine-10oz', 'yukon-fiesta-cup', 'yukon-drink-cooler-4en1', 'yukon-highliner-flask-9oz', 'yukon-surge-32oz', 'yukon-botella-24oz', 'yukon-botella-ninos-16oz', 'yukon-lunch-box-cooler', 'yukon-30-can-tech-cooler', 'yukon-cooler-bucket-20', 'yukon-alpha-backpack', 'yukon-overwatch-sling', 'yukon-camp-chair', 'yukon-sherpa-blanket', 'yukon-pour-over', 'yukon-charcoal-starter', 'yukon-neck-gaiter', 'yukon-arm-sleeves', 'yukon-dog-bowl-64oz', 'yukon-repuestos-vasos', 'yukon-cepillos', 'yukon-parches', 'yukon-grabado-laser');

-- Yukon Freedom Tumbler 20 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-freedom-tumbler-20oz', 'yukon', 'vasos', 'Yukon Freedom Tumbler 20 oz', 'Vaso térmico de acero inoxidable con tapa deslizante', '[]'::jsonb, '[["Capacidad","20 oz (591 ml)"],["Material","Acero inoxidable"],["Tapa","Deslizante, tinte UV"]]'::jsonb, 100, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-freedom-tumbler-20oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-freedom-tumbler-20oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro con dorado PVD","muestra":"#1c1c1e","sku":"MGYT20BLKG-PVD","precio":14800,"existencias":11,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt20blkgpvd-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Marigold","muestra":"#e9a23b","sku":"MGYT20MG","precio":14500,"existencias":5,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt20mg-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Soft Pink","muestra":"#efc3c9","sku":"MGYT2008","precio":14500,"existencias":2,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt2008-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Morado","muestra":"#6c4f8c","sku":"MGYT2004","precio":14000,"existencias":1,"fotos":["fotos/yukon/freedom-tumbler-20oz/mgyt2004-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Tumbler 30 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-freedom-tumbler-30oz', 'yukon', 'vasos', 'Yukon Freedom Tumbler 30 oz', 'Vaso térmico grande con tapa deslizante', '[]'::jsonb, '[["Capacidad","30 oz (887 ml)"],["Material","Acero inoxidable"]]'::jsonb, 101, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-freedom-tumbler-30oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-freedom-tumbler-30oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maroon","muestra":"#6b1f2a","sku":"MGYT3004","precio":16000,"existencias":0,"fotos":["fotos/yukon/freedom-tumbler-30oz/mgyt3004-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Kings XK7 Camo","muestra":"#8a8064","sku":"MGYT30XK7","precio":16000,"existencias":0,"fotos":["fotos/yukon/freedom-tumbler-30oz/mgyt30xk7-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Double Pint 32 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-double-pint-32oz', 'yukon', 'vasos', 'Yukon Double Pint 32 oz', 'Vaso térmico de 32 oz con tapa deslizante', '[]'::jsonb, '[["Capacidad","32 oz (946 ml)"],["Material","Acero inoxidable"]]'::jsonb, 102, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-double-pint-32oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-double-pint-32oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Teal con cobre PVD","muestra":"#1d7377","sku":"YDP32TB-PVD","precio":23000,"existencias":6,"fotos":["fotos/yukon/double-pint-32oz/ydp32tbpvd-1.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-2.webp","fotos/yukon/double-pint-32oz/ydp32tbpvd-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Fit Forty 40 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-fit-forty-40oz', 'yukon', 'vasos', 'Yukon Fit Forty 40 oz', 'Vaso térmico de 40 oz con manija', '[]'::jsonb, '[["Capacidad","40 oz (1.18 L)"],["Material","Acero inoxidable"]]'::jsonb, 103, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-fit-forty-40oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-fit-forty-40oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro con dorado PVD","muestra":"#1c1c1e","sku":"YH40BLKG-PVD","precio":25000,"existencias":null,"fotos":["fotos/yukon/fit-forty-40oz/yh40blkgpvd-1.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-2.webp","fotos/yukon/fit-forty-40oz/yh40blkgpvd-3.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Dorado","muestra":"#d4a937","sku":"YH40GLD","precio":25000,"existencias":null,"fotos":[],"detalles":[]},{"orden":2,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YH40NS","precio":25000,"existencias":null,"fotos":["fotos/yukon/fit-forty-40oz/yh40ns-1.webp","fotos/yukon/fit-forty-40oz/yh40ns-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Coffee Mug 16 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-freedom-mug-16oz', 'yukon', 'vasos', 'Yukon Freedom Coffee Mug 16 oz', 'Taza térmica para café con agarradera', '[]'::jsonb, '[["Capacidad","16 oz (473 ml)"],["Material","Acero inoxidable"]]'::jsonb, 104, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-freedom-mug-16oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-freedom-mug-16oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YOMG16OD","precio":18000,"existencias":null,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16od-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YOMG16BLK","precio":18000,"existencias":null,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16blk-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"YOMG16NB","precio":17500,"existencias":1,"fotos":["fotos/yukon/freedom-mug-16oz/yomg16nb-1.webp","fotos/yukon/freedom-mug-16oz/yomg16nb-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Freedom Wine 10 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-freedom-wine-10oz', 'yukon', 'vasos', 'Yukon Freedom Wine 10 oz', 'Copa térmica sin tallo con tapa deslizante', '[]'::jsonb, '[["Capacidad","10 oz (296 ml)"],["Tapa","Deslizante, tinte UV"]]'::jsonb, 105, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-freedom-wine-10oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-freedom-wine-10oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maroon","muestra":"#6b1f2a","sku":"YOWT1003","precio":14000,"existencias":8,"fotos":["fotos/yukon/freedom-wine-10oz/yowt1003-1.webp","fotos/yukon/freedom-wine-10oz/yowt1003-2.webp","fotos/yukon/freedom-wine-10oz/yowt1003-3.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Seafoam","muestra":"#8fcfbf","sku":"YOWT10SF","precio":14000,"existencias":2,"fotos":["fotos/yukon/freedom-wine-10oz/yowt10sf-1.webp","fotos/yukon/freedom-wine-10oz/yowt10sf-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Fiesta Cup 591 ml
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-fiesta-cup', 'yukon', 'vasos', 'Yukon Fiesta Cup 591 ml', 'Vaso de acero inoxidable con tapa transparente', '[]'::jsonb, '[["Capacidad","591 ml (20 oz)"]]'::jsonb, 106, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-fiesta-cup';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-fiesta-cup', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Navy","muestra":"#22304f","sku":"YFC20NB","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20nb-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Shocking Pink","muestra":"#e0368a","sku":"YFC20SP","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20sp-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YFC20NS","precio":16000,"existencias":null,"fotos":["fotos/yukon/fiesta-cup/yfc20ns-1.webp","fotos/yukon/fiesta-cup/yfc20ns-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Drink Cooler 4 en 1
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-drink-cooler-4en1', 'yukon', 'vasos', 'Yukon Drink Cooler 4 en 1', 'Enfriador para lata o botella que también es vaso de 12 oz', '[]'::jsonb, '[["Compatible con","Latas regulares, latas delgadas y botellas"],["Incluye","Vaso de 12 oz"]]'::jsonb, 107, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-drink-cooler-4en1';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-drink-cooler-4en1', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"Y41NS","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41ns-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"Y41BLK","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41blk-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"UV Black Leopard","muestra":"#3a3536","sku":"Y41UVBL","precio":17000,"existencias":null,"fotos":["fotos/yukon/drink-cooler-4en1/y41uvbl-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Gold Leopard","muestra":"#c9a050","sku":"Y41GDL","precio":17000,"existencias":2,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Highline Flask 9 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-highliner-flask-9oz', 'yukon', 'vasos', 'Yukon Highline Flask 9 oz', 'Petaca de acero inoxidable con tapa de rosca', '[]'::jsonb, '[["Capacidad","9 oz (266 ml)"]]'::jsonb, 108, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-highliner-flask-9oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-highliner-flask-9oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YF09BLK","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09blk-1.webp","fotos/yukon/highliner-flask-9oz/yf09blk-2.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YF09GB","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09gb-1.webp","fotos/yukon/highliner-flask-9oz/yf09gb-2.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Negro con cobre PVD","muestra":"#2b2420","sku":"YF09BLKC-PVD","precio":16000,"existencias":0,"fotos":["fotos/yukon/highliner-flask-9oz/yf09blkcpvd-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Surge Water Bottle 32 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-surge-32oz', 'yukon', 'vasos', 'Yukon Surge Water Bottle 32 oz', 'Botella térmica de acero inoxidable con tapa de rosca', '[]'::jsonb, '[["Capacidad","32 oz (946 ml)"],["Material","Acero inoxidable"]]'::jsonb, 109, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-surge-32oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-surge-32oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Blanco","muestra":"#f1f0ec","sku":"YSB32WHT","precio":26000,"existencias":4,"fotos":["fotos/yukon/surge-32oz/ysb32wht-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Neon Splatter","muestra":"#f4f1ea","sku":"YSB32NS","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32ns-1.webp","fotos/yukon/surge-32oz/ysb32ns-2.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"YSB32NB","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32nb-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"UV Black Leopard","muestra":"#3a3536","sku":"YSB32UVBL","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32uvbl-1.webp"],"detalles":[]},{"orden":4,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YSB32BLK","precio":26000,"existencias":null,"fotos":["fotos/yukon/surge-32oz/ysb32blk-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Water Bottle 24 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-botella-24oz', 'yukon', 'vasos', 'Yukon Water Bottle 24 oz', 'Botella térmica con tapa negra de rosca', '[]'::jsonb, '[["Capacidad","24 oz (710 ml)"]]'::jsonb, 110, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-botella-24oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-botella-24oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Dorado","muestra":"#d4a937","sku":"YWB24GOLD","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24gold-1.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Blanco","muestra":"#f1f0ec","sku":"YWB24WHT","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24wht-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Shocking Pink","muestra":"#e0368a","sku":"YWB24SP","precio":22000,"existencias":null,"fotos":["fotos/yukon/botella-24oz/ywb24sp-1.webp"],"detalles":[]},{"orden":3,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"YWB24BLK","precio":26000,"existencias":0,"fotos":["fotos/yukon/botella-24oz/ywb24blk-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Botella para niños 16 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-botella-ninos-16oz', 'yukon', 'vasos', 'Yukon Botella para niños 16 oz', 'Tapa con pajilla y base de silicona', '[]'::jsonb, '[["Capacidad","16 oz (473 ml)"],["Material","Acero inoxidable"]]'::jsonb, 111, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-botella-ninos-16oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-botella-ninos-16oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Navy","muestra":"#22304f","sku":"YKB16NB","precio":16000,"existencias":1,"fotos":["fotos/yukon/botella-ninos-16oz/ykb16nb-1.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-2.webp","fotos/yukon/botella-ninos-16oz/ykb16nb-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Lunch Box Cooler
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-lunch-box-cooler', 'yukon', 'hieleras', 'Yukon Lunch Box Cooler', 'Lonchera térmica para 8 latas', '[]'::jsonb, '[["Capacidad","8 latas"]]'::jsonb, 112, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-lunch-box-cooler';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-lunch-box-cooler', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab / Earth","muestra":"#6b6847","sku":"MGDYC84","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc84-1.webp","fotos/yukon/lunch-box-cooler/mgdyc84-2.webp","fotos/yukon/lunch-box-cooler/mgdyc84-3.webp","fotos/yukon/lunch-box-cooler/mgdyc84-4.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Gris / negro","muestra":"#6b6b6b","sku":"MGDYC83","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc83-1.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Navy","muestra":"#22304f","sku":"MGDYC85","precio":27000,"existencias":null,"fotos":["fotos/yukon/lunch-box-cooler/mgdyc85-1.webp","fotos/yukon/lunch-box-cooler/mgdyc85-2.webp","fotos/yukon/lunch-box-cooler/mgdyc85-3.webp","fotos/yukon/lunch-box-cooler/mgdyc85-4.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon 30 Can Tech Cooler
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-30-can-tech-cooler', 'yukon', 'hieleras', 'Yukon 30 Can Tech Cooler', 'Bolso térmico para 30 latas', '[]'::jsonb, '[["Capacidad","30 latas"]]'::jsonb, 113, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-30-can-tech-cooler';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-30-can-tech-cooler', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Mossy Oak Bottomland","muestra":"#6f5d42","sku":"MG30CTSCMOB","precio":110800,"existencias":0,"fotos":["fotos/yukon/30-can-tech-cooler/mg30ctscmob-1.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-2.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-3.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-4.webp","fotos/yukon/30-can-tech-cooler/mg30ctscmob-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Round Cooler 20 qt
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-cooler-bucket-20', 'yukon', 'hieleras', 'Yukon Round Cooler 20 qt', 'Hielera cilíndrica tipo balde', '[]'::jsonb, '[["Capacidad","20 cuartos"]]'::jsonb, 114, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-cooler-bucket-20';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-cooler-bucket-20', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Charcoal","muestra":"#3a3b3d","sku":"MGYRHC2005","precio":135600,"existencias":0,"fotos":["fotos/yukon/cooler-bucket-20/mgyrhc2005-1.webp","fotos/yukon/cooler-bucket-20/mgyrhc2005-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Alpha Backpack
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-alpha-backpack', 'yukon', 'mochilas', 'Yukon Alpha Backpack', 'Mochila táctica', '[]'::jsonb, '[]'::jsonb, 115, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-alpha-backpack';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-alpha-backpack', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Coyote / Foliage","muestra":"#8a7457","sku":"MG-5033TT","precio":67800,"existencias":1,"fotos":["fotos/yukon/alpha-backpack/mg5033tt-1.webp","fotos/yukon/alpha-backpack/mg5033tt-2.webp","fotos/yukon/alpha-backpack/mg5033tt-3.webp","fotos/yukon/alpha-backpack/mg5033tt-4.webp","fotos/yukon/alpha-backpack/mg5033tt-5.webp"],"detalles":[["Carga","Hasta 30 kg"]]},{"orden":1,"version":null,"color":"Negro","muestra":"#1c1c1e","sku":"MG-5033","precio":63000,"existencias":1,"fotos":["fotos/yukon/alpha-backpack/mg5033-1.webp","fotos/yukon/alpha-backpack/mg5033-2.webp","fotos/yukon/alpha-backpack/mg5033-3.webp","fotos/yukon/alpha-backpack/mg5033-4.webp","fotos/yukon/alpha-backpack/mg5033-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Overwatch Sling Pack
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-overwatch-sling', 'yukon', 'bolsos', 'Yukon Overwatch Sling Pack', 'Bolso cruzado táctico', '[]'::jsonb, '[]'::jsonb, 116, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-overwatch-sling';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-overwatch-sling', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Coyote / Foliage","muestra":"#8a7457","sku":"MG-5032TT","precio":60000,"existencias":0,"fotos":["fotos/yukon/overwatch-sling/mg5032tt-1.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Folding Camp Chair
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-camp-chair', 'yukon', 'sillas', 'Yukon Folding Camp Chair', 'Silla plegable para acampar', '[]'::jsonb, '[]'::jsonb, 117, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-camp-chair';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-camp-chair', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul / gris","muestra":"#3e6aa8","sku":"YCC8104BG","precio":40000,"existencias":0,"fotos":["fotos/yukon/camp-chair/ycc8104bg-1.webp","fotos/yukon/camp-chair/ycc8104bg-2.webp","fotos/yukon/camp-chair/ycc8104bg-3.webp","fotos/yukon/camp-chair/ycc8104bg-4.webp","fotos/yukon/camp-chair/ycc8104bg-5.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Vintage Camo","muestra":"#6f6a4e","sku":"YCC8103VC","precio":40000,"existencias":0,"fotos":["fotos/yukon/camp-chair/ycc8103vc-1.webp","fotos/yukon/camp-chair/ycc8103vc-2.webp","fotos/yukon/camp-chair/ycc8103vc-3.webp","fotos/yukon/camp-chair/ycc8103vc-4.webp","fotos/yukon/camp-chair/ycc8103vc-5.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Sherpa Blanket
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-sherpa-blanket', 'yukon', 'camping', 'Yukon Sherpa Blanket', 'Cobija forrada en sherpa', '[]'::jsonb, '[["Medidas","50\" x 60\" (127 x 152 cm)"]]'::jsonb, 118, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-sherpa-blanket';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-sherpa-blanket', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Maya Festival","muestra":"#a0473a","sku":"MGYSB8029","precio":32000,"existencias":0,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Pour Over Coffee
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-pour-over', 'yukon', 'parrillas', 'Yukon Pour Over Coffee', 'Chorreador de café para el campo o la casa', '[]'::jsonb, '[]'::jsonb, 119, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-pour-over';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-pour-over', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"YPC23DRB","precio":14800,"existencias":1,"fotos":["fotos/yukon/pour-over/ypc23drb-1.webp","fotos/yukon/pour-over/ypc23drb-2.webp","fotos/yukon/pour-over/ypc23drb-3.webp","fotos/yukon/pour-over/ypc23drb-4.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Charcoal Starter
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-charcoal-starter', 'yukon', 'parrillas', 'Yukon Charcoal Starter', 'Chimenea para encender carbón', '[]'::jsonb, '[]'::jsonb, 120, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-charcoal-starter';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-charcoal-starter', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"MGBBQCS1","precio":16500,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Neck Gaiter
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-neck-gaiter', 'yukon', 'proteccion', 'Yukon Neck Gaiter', 'Cuello multiuso con protección solar SPF 50', '[]'::jsonb, '[["Protección","SPF 50"],["Material","Poli-Spandex Polar Tech PowerDry"]]'::jsonb, 121, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-neck-gaiter';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-neck-gaiter', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Aztec","muestra":"#a0473a","sku":"MGYNG816","precio":6000,"existencias":null,"fotos":["fotos/yukon/neck-gaiter/mgyng816-1.webp","fotos/yukon/neck-gaiter/mgyng816-2.webp","fotos/yukon/neck-gaiter/mgyng816-3.webp","fotos/yukon/neck-gaiter/mgyng816-4.webp","fotos/yukon/neck-gaiter/mgyng816-5.webp"],"detalles":[]},{"orden":1,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"MGYNG813","precio":6000,"existencias":null,"fotos":["fotos/yukon/neck-gaiter/mgyng813-1.webp","fotos/yukon/neck-gaiter/mgyng813-2.webp","fotos/yukon/neck-gaiter/mgyng813-3.webp","fotos/yukon/neck-gaiter/mgyng813-4.webp","fotos/yukon/neck-gaiter/mgyng813-5.webp"],"detalles":[]},{"orden":2,"version":null,"color":"Otro diseño","muestra":null,"sku":"MGYNG820","precio":6000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Arm Sleeves
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-arm-sleeves', 'yukon', 'proteccion', 'Yukon Arm Sleeves', 'Mangas para brazos con protección solar SPF 50', '[]'::jsonb, '[["Protección","SPF 50"],["Colores","Te confirmamos los colores disponibles por WhatsApp"]]'::jsonb, 122, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-arm-sleeves';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-arm-sleeves', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Colores surtidos","muestra":null,"sku":"MGYAS804","precio":6000,"existencias":1,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Dog Bowl 64 oz
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-dog-bowl-64oz', 'yukon', 'accesorios', 'Yukon Dog Bowl 64 oz', 'Plato de acero inoxidable para mascota', '[]'::jsonb, '[["Capacidad","64 oz (1.9 L)"]]'::jsonb, 123, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-dog-bowl-64oz';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-dog-bowl-64oz', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Olive Drab","muestra":"#5a5a3b","sku":"MG64DB-DRB","precio":21000,"existencias":2,"fotos":["fotos/yukon/dog-bowl-64oz/mg64dbdrb-1.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-2.webp","fotos/yukon/dog-bowl-64oz/mg64dbdrb-3.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Repuestos para vasos
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-repuestos-vasos', 'yukon', 'accesorios', 'Yukon Repuestos para vasos', 'Agarraderas y tapas de repuesto', '[]'::jsonb, '[]'::jsonb, 124, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-repuestos-vasos';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-repuestos-vasos', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":"Agarradera 20 oz","color":"Negro","muestra":"#1c1c1e","sku":"MGTH201","precio":6400,"existencias":1,"fotos":["fotos/yukon/repuestos-vasos/mgth201-1.webp"],"detalles":[]},{"orden":1,"version":"Agarradera 30 oz","color":"Negro","muestra":"#1c1c1e","sku":"MGTH301","precio":6400,"existencias":2,"fotos":["fotos/yukon/repuestos-vasos/mgth301-1.webp"],"detalles":[]},{"orden":2,"version":"Tapa 20 oz","color":"Smoke","muestra":"#4a4a4a","sku":"MGL2001SM","precio":6400,"existencias":3,"fotos":["fotos/yukon/repuestos-vasos/mgl2001sm-1.webp"],"detalles":[]},{"orden":3,"version":"Tapa 16 · 30 · 32 oz","color":"Smoke","muestra":"#4a4a4a","sku":"MGL3001SM","precio":6400,"existencias":1,"fotos":["fotos/yukon/repuestos-vasos/mgl3001sm-1.webp"],"detalles":[["Compatible con","Coffee Mug 16 oz, Tumbler 30 oz y Double Pint 32 oz"]]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Set de cepillos
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-cepillos', 'yukon', 'accesorios', 'Yukon Set de cepillos', 'Para limpiar botellas y pajillas', '[]'::jsonb, '[]'::jsonb, 125, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-cepillos';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-cepillos', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":"Azul / gris","muestra":"#5b7a99","sku":"YBS12BG","precio":5950,"existencias":1,"fotos":["fotos/yukon/cepillos/ybs12bg-1.webp","fotos/yukon/cepillos/ybs12bg-2.webp"],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Yukon Parches con velcro
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-parches', 'yukon', 'accesorios', 'Yukon Parches con velcro', 'Diseños variados', '[]'::jsonb, '[]'::jsonb, 126, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-parches';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-parches', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"519","precio":3500,"existencias":3,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

-- Grabado láser de nombre
insert into public.productos (id, marca, categoria, modelo, subtitulo, secciones, detalles, orden, activo)
values ('yukon-grabado-laser', 'yukon', 'accesorios', 'Grabado láser de nombre', 'Personalizá tu vaso Yukon con tu nombre', '[{"titulo":"Descripción","texto":"Agregalo junto a tu vaso o botella Yukon y escribinos por WhatsApp el nombre que querés grabar."}]'::jsonb, '[]'::jsonb, 127, true)
on conflict (id) do update set categoria = excluded.categoria, modelo = excluded.modelo, subtitulo = excluded.subtitulo,
  secciones = excluded.secciones, detalles = excluded.detalles, activo = true;
delete from public.variantes where producto_id = 'yukon-grabado-laser';
insert into public.variantes (producto_id, orden, version, color, muestra, sku, precio, existencias, fotos, detalles)
select 'yukon-grabado-laser', v.orden, v.version, v.color, v.muestra, v.sku, v.precio, v.existencias, v.fotos, v.detalles
from jsonb_to_recordset('[{"orden":0,"version":null,"color":null,"muestra":null,"sku":"GRABNOM","precio":3500,"existencias":null,"fotos":[],"detalles":[]}]'::jsonb) as v(orden int, version text, color text, muestra text, sku text, precio int, existencias int, fotos jsonb, detalles jsonb);

commit;
notify pgrst, 'reload schema';
