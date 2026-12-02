-- =========================================================
-- GAMÉ · Base de datos (Supabase)
-- Pegá TODO este archivo en Supabase → SQL Editor → New query → Run.
-- Se puede volver a ejecutar sin borrar datos.
-- =========================================================

-- ---------- Tablas ----------
create table if not exists public.categorias (
  id      text primary key check (id ~ '^[a-z0-9-]+$'),
  nombre  text not null,
  orden   integer not null default 0
);

create table if not exists public.marcas (
  id      text primary key check (id ~ '^[a-z0-9-]+$'),
  nombre  text not null,
  logo    text,
  orden   integer not null default 0
);

create table if not exists public.productos (
  id          text primary key check (id ~ '^[a-z0-9-]+$'),
  categoria   text references public.categorias(id) on update cascade on delete set null,
  modelo      text not null,
  subtitulo   text,
  secciones   jsonb not null default '[]'::jsonb,
  detalles    jsonb not null default '[]'::jsonb,
  orden       integer not null default 0,
  activo      boolean not null default true,
  actualizado timestamptz not null default now()
);

create table if not exists public.variantes (
  id          bigint generated always as identity primary key,
  producto_id text not null references public.productos(id) on update cascade on delete cascade,
  orden       integer not null default 0,
  version     text,
  modelo      text,
  subtitulo   text,
  color       text,
  muestra     text,
  sku         text,
  precio      integer check (precio is null or precio >= 0),
  descuento   integer not null default 0 check (descuento between 0 and 90),
  existencias integer check (existencias is null or existencias >= 0),
  fotos       jsonb not null default '[]'::jsonb,
  detalles    jsonb not null default '[]'::jsonb,
  activo      boolean not null default true,
  actualizado timestamptz not null default now()
);
-- Marca de cada producto (se agrega también si la tabla ya existía)
alter table public.productos add column if not exists marca text references public.marcas(id) on update cascade on delete set null;
create index if not exists productos_marca_idx on public.productos(marca);

create index if not exists variantes_producto_idx on public.variantes(producto_id);

create table if not exists public.pedidos (
  id          bigint generated always as identity primary key,
  numero      text unique,
  creado      timestamptz not null default now(),
  estado      text not null default 'cotizacion' check (estado in ('cotizacion', 'vendido', 'cancelado')),
  entrega     text,
  items       jsonb not null,
  total       integer not null default 0,
  total_venta integer,
  rastreo     jsonb not null default '{}'::jsonb,
  vendido_en  timestamptz,
  meta_estado text,
  notas       text
);
create index if not exists pedidos_creado_idx on public.pedidos(creado desc);

-- Textos y contacto de la tienda (se editan en el panel → Tienda)
create table if not exists public.ajustes (
  id          integer primary key default 1 check (id = 1),
  datos       jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
insert into public.ajustes (id) values (1) on conflict (id) do nothing;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email   text,
  creado  timestamptz not null default now()
);

-- Fecha de última edición
create or replace function public.tocar_actualizado() returns trigger language plpgsql as $$
begin new.actualizado := now(); return new; end $$;
drop trigger if exists productos_actualizado on public.productos;
create trigger productos_actualizado before update on public.productos for each row execute function public.tocar_actualizado();
drop trigger if exists variantes_actualizado on public.variantes;
create trigger variantes_actualizado before update on public.variantes for each row execute function public.tocar_actualizado();

-- ---------- ¿Quién es administrador? ----------
create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- Seguridad por filas ----------
alter table public.ajustes    enable row level security;
alter table public.marcas     enable row level security;
alter table public.categorias enable row level security;
alter table public.productos  enable row level security;
alter table public.variantes  enable row level security;
alter table public.pedidos    enable row level security;
alter table public.admins     enable row level security;

drop policy if exists "ver ajustes" on public.ajustes;
create policy "ver ajustes" on public.ajustes for select using (true);
drop policy if exists "admin ajustes" on public.ajustes;
create policy "admin ajustes" on public.ajustes for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "ver marcas" on public.marcas;
create policy "ver marcas" on public.marcas for select using (true);
drop policy if exists "admin marcas" on public.marcas;
create policy "admin marcas" on public.marcas for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "ver categorias" on public.categorias;
create policy "ver categorias" on public.categorias for select using (true);
drop policy if exists "admin categorias" on public.categorias;
create policy "admin categorias" on public.categorias for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "ver productos" on public.productos;
create policy "ver productos" on public.productos for select using (activo or public.es_admin());
drop policy if exists "admin productos" on public.productos;
create policy "admin productos" on public.productos for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "ver variantes" on public.variantes;
create policy "ver variantes" on public.variantes for select using (
  public.es_admin() or (activo and exists (select 1 from public.productos p where p.id = producto_id and p.activo))
);
drop policy if exists "admin variantes" on public.variantes;
create policy "admin variantes" on public.variantes for all to authenticated using (public.es_admin()) with check (public.es_admin());

-- Pedidos: los clientes NO pueden leerlos; solo se crean con crear_cotizacion()
drop policy if exists "admin pedidos" on public.pedidos;
create policy "admin pedidos" on public.pedidos for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "ver mi admin" on public.admins;
create policy "ver mi admin" on public.admins for select to authenticated using (user_id = auth.uid());

grant select on public.ajustes, public.marcas, public.categorias, public.productos, public.variantes to anon, authenticated;
grant insert, update on public.ajustes to authenticated;
grant insert, update, delete on public.marcas, public.categorias, public.productos, public.variantes to authenticated;
grant select, update, delete on public.pedidos to authenticated;
grant select on public.admins to authenticated;
revoke all on public.pedidos from anon;

-- ---------- Cotización (la crea el cliente desde el carrito) ----------
-- Recalcula precios y descuentos desde la base de datos y valida el inventario.
create or replace function public.crear_cotizacion(p_items jsonb, p_entrega text default null, p_rastreo jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r record; precio_u integer; lineas jsonb := '[]'::jsonb; errores jsonb := '[]'::jsonb;
  tot integer := 0; n integer := 0; nid bigint; num text; ras jsonb;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 40 then
    raise exception 'carrito_invalido';
  end if;

  for r in
    with pedidos_in as (
      select (e->>'variante_id')::bigint as vid, sum((e->>'cantidad')::integer) as cant
      from jsonb_array_elements(p_items) e group by 1
    )
    select i.vid, i.cant, v.id, v.producto_id, v.sku, v.version, v.color, v.precio, v.descuento, v.existencias,
           coalesce(v.modelo, p.modelo) as nombre, p.categoria, p.marca
    from pedidos_in i
    left join public.variantes v on v.id = i.vid and v.activo
    left join public.productos p on p.id = v.producto_id and p.activo
  loop
    if r.cant is null or r.cant < 1 or r.cant > 50 then raise exception 'cantidad_invalida'; end if;
    if r.id is null or r.nombre is null then
      errores := errores || jsonb_build_object('variante_id', r.vid, 'disponibles', 0);
      continue;
    end if;
    if r.existencias is not null and r.cant > r.existencias then
      errores := errores || jsonb_build_object('variante_id', r.vid, 'disponibles', r.existencias);
      continue;
    end if;
    precio_u := case when r.precio is null or r.precio = 0 then null else round(r.precio * (100 - r.descuento) / 100.0)::integer end;
    lineas := lineas || jsonb_build_object(
      'variante_id', r.id, 'producto_id', r.producto_id, 'sku', r.sku, 'nombre', r.nombre,
      'version', r.version, 'color', r.color, 'categoria', r.categoria, 'marca', r.marca, 'cantidad', r.cant,
      'precio', precio_u, 'precio_lista', r.precio, 'descuento', r.descuento,
      'por_confirmar', r.existencias is null);
    tot := tot + coalesce(precio_u, 0) * r.cant;
    n := n + r.cant;
  end loop;

  if jsonb_array_length(errores) > 0 then
    return jsonb_build_object('ok', false, 'errores', errores);
  end if;

  -- Solo identificadores técnicos de Meta, y solo si la persona aceptó el aviso de privacidad
  ras := case when coalesce((p_rastreo->>'consent')::boolean, false) then jsonb_strip_nulls(jsonb_build_object(
      'consent', true,
      'fbp', left(p_rastreo->>'fbp', 120), 'fbc', left(p_rastreo->>'fbc', 300),
      'ua', left(p_rastreo->>'ua', 400), 'eid', left(p_rastreo->>'eid', 64),
      'url', left(p_rastreo->>'url', 300)))
    else '{"consent": false}'::jsonb end;

  insert into public.pedidos (items, total, entrega, rastreo)
  values (lineas, tot, left(p_entrega, 80), ras) returning id into nid;
  num := 'GM-' || to_char(now() at time zone 'America/Costa_Rica', 'YYMMDD') || '-' || lpad(nid::text, 4, '0');
  update public.pedidos set numero = num where id = nid;

  return jsonb_build_object('ok', true, 'numero', num, 'total', tot, 'num_items', n, 'items', lineas);
end $$;

-- ---------- Venta confirmada (solo administradores) ----------
-- Descuenta el inventario y marca el pedido como vendido.
create or replace function public.marcar_vendido(p_id bigint, p_total integer default null, p_forzar boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ped public.pedidos; it jsonb; ex integer; faltan jsonb := '[]'::jsonb;
begin
  if not public.es_admin() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  select * into ped from public.pedidos where id = p_id for update;
  if not found then raise exception 'pedido_no_existe'; end if;
  if ped.estado <> 'cotizacion' then raise exception 'pedido_%', ped.estado; end if;

  for it in select * from jsonb_array_elements(ped.items) loop
    select existencias into ex from public.variantes where id = (it->>'variante_id')::bigint for update;
    if found and ex is not null and ex < (it->>'cantidad')::integer then
      faltan := faltan || jsonb_build_object('variante_id', it->'variante_id', 'nombre', it->>'nombre',
        'color', it->>'color', 'pedidas', (it->>'cantidad')::integer, 'disponibles', ex);
    end if;
  end loop;
  if jsonb_array_length(faltan) > 0 and not p_forzar then
    return jsonb_build_object('ok', false, 'faltan', faltan);
  end if;

  for it in select * from jsonb_array_elements(ped.items) loop
    update public.variantes
       set existencias = greatest(0, existencias - (it->>'cantidad')::integer)
     where id = (it->>'variante_id')::bigint and existencias is not null;
  end loop;

  update public.pedidos
     set estado = 'vendido', vendido_en = now(), total_venta = coalesce(p_total, ped.total)
   where id = p_id returning * into ped;
  return jsonb_build_object('ok', true, 'pedido', to_jsonb(ped));
end $$;

-- ---------- Anular una venta (devuelve las unidades al inventario) ----------
create or replace function public.anular_venta(p_id bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ped public.pedidos; it jsonb;
begin
  if not public.es_admin() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  select * into ped from public.pedidos where id = p_id for update;
  if not found or ped.estado <> 'vendido' then raise exception 'pedido_no_vendido'; end if;
  for it in select * from jsonb_array_elements(ped.items) loop
    update public.variantes set existencias = existencias + (it->>'cantidad')::integer
     where id = (it->>'variante_id')::bigint and existencias is not null;
  end loop;
  update public.pedidos set estado = 'cancelado' where id = p_id returning * into ped;
  return jsonb_build_object('ok', true, 'pedido', to_jsonb(ped));
end $$;

-- ---------- Aviso por correo de cada cotización nueva ----------
-- La llama /api/aviso (Vercel). Entrega cada cotización UNA sola vez y solo
-- si se creó hace menos de 30 minutos, para que nadie pueda reenviar avisos.
alter table public.pedidos add column if not exists avisado timestamptz;
create or replace function public.tomar_aviso(p_numero text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ped public.pedidos;
begin
  update public.pedidos set avisado = now()
   where numero = p_numero and avisado is null and creado > now() - interval '30 minutes'
  returning * into ped;
  if not found then return null; end if;
  return jsonb_build_object('numero', ped.numero, 'creado', ped.creado, 'entrega', ped.entrega,
                            'items', ped.items, 'total', ped.total);
end $$;

revoke all on function public.crear_cotizacion(jsonb, text, jsonb) from public;
grant execute on function public.crear_cotizacion(jsonb, text, jsonb) to anon, authenticated;
revoke all on function public.marcar_vendido(bigint, integer, boolean) from public, anon;
grant execute on function public.marcar_vendido(bigint, integer, boolean) to authenticated;
revoke all on function public.anular_venta(bigint) from public, anon;
grant execute on function public.anular_venta(bigint) to authenticated;
revoke all on function public.tomar_aviso(text) from public;
grant execute on function public.tomar_aviso(text) to anon, authenticated;

-- ---------- Fotos (Storage) ----------
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true)
on conflict (id) do update set public = true;

drop policy if exists "fotos admin subir" on storage.objects;
create policy "fotos admin subir" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.es_admin());
drop policy if exists "fotos admin cambiar" on storage.objects;
create policy "fotos admin cambiar" on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and public.es_admin());
drop policy if exists "fotos admin borrar" on storage.objects;
create policy "fotos admin borrar" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and public.es_admin());

-- Avisar a Supabase que hay tablas nuevas (evita el error "schema cache")
notify pgrst, 'reload schema';

-- =========================================================
-- ÚLTIMO PASO (una sola vez): convertir tu usuario en administrador.
-- 1) Authentication → Users → Add user → Create new user (tu correo y una contraseña).
-- 2) Cambiá el correo de abajo por el tuyo, seleccioná SOLO estas líneas y tocá Run:
--
-- insert into public.admins (user_id, email)
-- select id, email from auth.users where email = 'tu-correo@ejemplo.com'
-- on conflict (user_id) do nothing;
-- =========================================================
