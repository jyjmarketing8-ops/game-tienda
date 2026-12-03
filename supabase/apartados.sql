-- =========================================================
-- GAMÉ · Apartado de stock por 2 horas
-- Cuando un cliente envía su cotización, las unidades que pidió
-- quedan apartadas 2 horas: nadie más las puede cotizar.
-- Si en ese tiempo no se marca "vendido", se liberan solas
-- (no hace falta ningún proceso: se calcula con la hora).
--
-- Stock disponible para clientes = existencias − unidades apartadas
-- por cotizaciones vigentes. Las existencias reales solo bajan al
-- marcar vendido, igual que antes.
-- =========================================================

alter table public.pedidos add column if not exists apartado_hasta timestamptz;
create index if not exists pedidos_apartado_idx on public.pedidos(apartado_hasta) where estado = 'cotizacion';

-- Unidades apartadas por variante (cotizaciones vigentes).
-- p_excluir: no contar ese pedido (para venderlo sin chocar con su propio apartado).
create or replace function public.apartadas(p_excluir bigint default null)
returns table (variante_id bigint, cantidad integer, libera timestamptz)
language sql stable security definer set search_path = public as $$
  select (it->>'variante_id')::bigint, sum((it->>'cantidad')::integer)::integer, min(p.apartado_hasta)
    from public.pedidos p, jsonb_array_elements(p.items) it
   where p.estado = 'cotizacion' and p.apartado_hasta > now()
     and (p_excluir is null or p.id <> p_excluir)
     and not coalesce((it->>'por_confirmar')::boolean, false)
   group by 1
$$;

-- Lo que lee la tienda: solo cantidades por variante (sin datos de clientes).
create or replace function public.stock_apartado()
returns table (variante_id bigint, cantidad integer, libera timestamptz)
language sql stable security definer set search_path = public as $$
  select * from public.apartadas(null)
$$;

-- ---------- Cotización: valida contra stock disponible y aparta 2 horas ----------
create or replace function public.crear_cotizacion(p_items jsonb, p_entrega text default null, p_rastreo jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r record; precio_u integer; lineas jsonb := '[]'::jsonb; errores jsonb := '[]'::jsonb;
  tot integer := 0; n integer := 0; nid bigint; num text; ras jsonb; disp integer; hasta timestamptz;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 40 then
    raise exception 'carrito_invalido';
  end if;

  -- Bloquea las variantes pedidas: si dos clientes envían a la vez, el segundo espera
  -- y ve el apartado del primero (evita la sobreventa por simultaneidad).
  perform 1 from public.variantes
   where id in (select (e->>'variante_id')::bigint from jsonb_array_elements(p_items) e)
   order by id for update;

  for r in
    with pedidos_in as (
      select (e->>'variante_id')::bigint as vid, sum((e->>'cantidad')::integer) as cant
      from jsonb_array_elements(p_items) e group by 1
    )
    select i.vid, i.cant, v.id, v.producto_id, v.sku, v.version, v.color, v.precio, v.descuento, v.existencias,
           coalesce(v.modelo, p.modelo) as nombre, p.categoria, p.marca,
           coalesce(a.cantidad, 0) as apartadas
    from pedidos_in i
    left join public.variantes v on v.id = i.vid and v.activo
    left join public.productos p on p.id = v.producto_id and p.activo
    left join public.apartadas(null) a on a.variante_id = i.vid
  loop
    if r.cant is null or r.cant < 1 or r.cant > 50 then raise exception 'cantidad_invalida'; end if;
    if r.id is null or r.nombre is null then
      errores := errores || jsonb_build_object('variante_id', r.vid, 'disponibles', 0);
      continue;
    end if;
    disp := case when r.existencias is null then null else greatest(0, r.existencias - r.apartadas) end;
    if disp is not null and r.cant > disp then
      errores := errores || jsonb_build_object('variante_id', r.vid, 'disponibles', disp, 'apartadas', r.apartadas);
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

  hasta := now() + interval '2 hours';
  insert into public.pedidos (items, total, entrega, rastreo, apartado_hasta)
  values (lineas, tot, left(p_entrega, 80), ras, hasta) returning id into nid;
  num := 'GM-' || to_char(now() at time zone 'America/Costa_Rica', 'YYMMDD') || '-' || lpad(nid::text, 4, '0');
  update public.pedidos set numero = num where id = nid;

  return jsonb_build_object('ok', true, 'numero', num, 'total', tot, 'num_items', n, 'items', lineas, 'apartado_hasta', hasta);
end $$;

-- ---------- Vender: no puede usar unidades apartadas por OTRA cotización vigente ----------
create or replace function public.marcar_vendido(p_id bigint, p_total integer default null, p_forzar boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ped public.pedidos; it jsonb; ex integer; otras integer; faltan jsonb := '[]'::jsonb;
begin
  if not public.es_admin() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  select * into ped from public.pedidos where id = p_id for update;
  if not found then raise exception 'pedido_no_existe'; end if;
  if ped.estado <> 'cotizacion' then raise exception 'pedido_%', ped.estado; end if;

  for it in select * from jsonb_array_elements(ped.items) loop
    ex := null;
    select existencias into ex from public.variantes where id = (it->>'variante_id')::bigint for update;
    select coalesce(sum(a.cantidad), 0) into otras from public.apartadas(p_id) a where a.variante_id = (it->>'variante_id')::bigint;
    if ex is not null and ex - otras < (it->>'cantidad')::integer then
      faltan := faltan || jsonb_build_object('variante_id', it->'variante_id', 'nombre', it->>'nombre',
        'color', it->>'color', 'pedidas', (it->>'cantidad')::integer, 'disponibles', greatest(0, ex - otras),
        'existencias', ex, 'apartadas', otras);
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

-- ---------- Aviso por correo: incluye hasta cuándo está apartado ----------
create or replace function public.tomar_aviso(p_numero text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ped public.pedidos;
begin
  update public.pedidos set avisado = now()
   where numero = p_numero and avisado is null and creado > now() - interval '30 minutes'
  returning * into ped;
  if not found then return null; end if;
  return jsonb_build_object('numero', ped.numero, 'creado', ped.creado, 'entrega', ped.entrega,
                            'items', ped.items, 'total', ped.total, 'apartado_hasta', ped.apartado_hasta);
end $$;

revoke all on function public.apartadas(bigint) from public, anon, authenticated;
revoke all on function public.stock_apartado() from public;
grant execute on function public.stock_apartado() to anon, authenticated;
revoke all on function public.crear_cotizacion(jsonb, text, jsonb) from public;
grant execute on function public.crear_cotizacion(jsonb, text, jsonb) to anon, authenticated;
revoke all on function public.marcar_vendido(bigint, integer, boolean) from public, anon;
grant execute on function public.marcar_vendido(bigint, integer, boolean) to authenticated;
revoke all on function public.tomar_aviso(text) from public;
grant execute on function public.tomar_aviso(text) to anon, authenticated;
