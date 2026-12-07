-- =========================================================
-- GAMÉ · Ajustes privados (comisión de ventas)
-- A diferencia de "ajustes" (textos públicos de la tienda),
-- esta tabla solo la pueden leer y cambiar los administradores.
-- Guarda cómo se calcula la comisión en la pestaña Ventas:
--   { "comision": { "tipo": "pct" | "fijo", "valor": 10 } }
-- =========================================================

create table if not exists public.ajustes_privados (
  id integer primary key default 1 check (id = 1),
  datos jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);

alter table public.ajustes_privados enable row level security;
drop policy if exists "admin ajustes privados" on public.ajustes_privados;
create policy "admin ajustes privados" on public.ajustes_privados for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

revoke all on public.ajustes_privados from anon;
grant select, insert, update on public.ajustes_privados to authenticated;

drop trigger if exists ajustes_privados_actualizado on public.ajustes_privados;
create trigger ajustes_privados_actualizado before update on public.ajustes_privados
  for each row execute function public.tocar_actualizado();

-- Consultas rápidas del reporte de ventas por mes
create index if not exists pedidos_vendido_en_idx on public.pedidos(vendido_en) where estado = 'vendido';
