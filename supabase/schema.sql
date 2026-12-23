-- Ejecutar completo en Supabase > SQL Editor
create table public.dulces (
  id uuid primary key default gen_random_uuid(),
  creado timestamptz not null default now(),
  nombre text not null check (char_length(btrim(nombre)) between 1 and 60),
  asiste boolean not null,
  aporta text not null default '' check (char_length(aporta) <= 40),
  regalo text not null check (regalo in ('ponche','estrella','abrazo','trebol','corazon','cohete')),
  mensaje text not null check (char_length(btrim(mensaje)) between 1 and 240),
  cancion text not null default '' check (char_length(cancion) <= 100),
  enlace text not null default '' check (char_length(enlace) <= 200 and (enlace = '' or enlace ~ '^https://'))
);

-- La piñata se libera desde el panel.
create table public.estado (id boolean primary key default true check (id), liberada boolean not null default false);
insert into public.estado default values;
alter table public.estado enable row level security;
revoke all on public.estado from anon, authenticated;

create function public.esta_liberada() returns boolean
language sql security definer set search_path = '' stable
as $$ select liberada from public.estado $$;

-- Los invitados solo pueden agregar; no leer, editar ni borrar.
alter table public.dulces enable row level security;
revoke all on public.dulces from anon, authenticated;
grant insert (nombre, asiste, aporta, regalo, mensaje, cancion, enlace) on public.dulces to anon;
create policy "invitados agregan" on public.dulces for insert to anon with check (not public.esta_liberada());

create function public.contar_dulces() returns bigint
language sql security definer set search_path = '' stable
as $$ select count(*) from public.dulces $$;

-- Devuelve los mensajes solo si la piñata está liberada.
create function public.abrir_pinata()
returns table (nombre text, regalo text, mensaje text, cancion text, enlace text)
language sql security definer set search_path = '' stable
as $$
  select d.nombre, d.regalo, d.mensaje, d.cancion, d.enlace
  from public.dulces d
  where public.esta_liberada()
  order by d.creado
$$;

revoke all on function public.esta_liberada(), public.contar_dulces(), public.abrir_pinata() from public;
grant execute on function public.esta_liberada(), public.contar_dulces(), public.abrir_pinata() to anon;
