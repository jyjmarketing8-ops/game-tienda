-- =========================================================
-- GAMÉ · Ajustes privados (comisión de ventas)
-- A diferencia de "ajustes" (textos públicos de la tienda),
-- esta tabla solo la pueden leer y cambiar los administradores.
-- Guarda cómo se calcula la comisión en la pestaña Ventas:
--   { "comision": { "tipo": "pct" | "fijo", "valor": 10 } }
--
-- Dueños y personal: la pestaña Ventas y la comisión son solo para
-- administradores marcados como dueño (admins.dueno = true).
-- El personal (dueno = false) puede atender pedidos, precios y productos,
-- pero no ve Ventas ni la comisión.
-- =========================================================

alter table public.admins add column if not exists dueno boolean not null default false;
-- Los administradores que ya existen al instalar esto quedan como dueños
-- (solo la primera vez que se agrega la columna).
do $$ begin
  if not exists (select 1 from public.admins where dueno) then update public.admins set dueno = true; end if;
end $$;

create or replace function public.es_dueno() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid() and dueno);
$$;
revoke all on function public.es_dueno() from public, anon;
grant execute on function public.es_dueno() to authenticated;

create table if not exists public.ajustes_privados (
  id integer primary key default 1 check (id = 1),
  datos jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);

alter table public.ajustes_privados enable row level security;
drop policy if exists "admin ajustes privados" on public.ajustes_privados;
create policy "admin ajustes privados" on public.ajustes_privados for all to authenticated
  using (public.es_dueno()) with check (public.es_dueno());

revoke all on public.ajustes_privados from anon;
grant select, insert, update on public.ajustes_privados to authenticated;

drop trigger if exists ajustes_privados_actualizado on public.ajustes_privados;
create trigger ajustes_privados_actualizado before update on public.ajustes_privados
  for each row execute function public.tocar_actualizado();

-- Consultas rápidas del reporte de ventas por mes
create index if not exists pedidos_vendido_en_idx on public.pedidos(vendido_en) where estado = 'vendido';

-- =========================================================
-- AGREGAR PERSONAL (sin acceso a Ventas ni comisión):
-- 1) Authentication → Users → Add user → Create new user (correo y contraseña).
-- 2) Cambiá el correo y ejecutá solo estas líneas:
--
-- insert into public.admins (user_id, email, dueno)
-- select id, email, false from auth.users where email = 'personal@ejemplo.com'
-- on conflict (user_id) do update set dueno = false;
-- =========================================================
