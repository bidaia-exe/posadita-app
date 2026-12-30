-- Ejecutar DESPUÉS de schema.sql
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function public.es_admin() returns boolean
language sql security definer set search_path = '' stable
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- Sin permiso sobre mensaje: la sorpresa no llega en la lista; canción y enlace sí para armar la playlist.
grant select (id, creado, nombre, asiste, aporta, cancion, enlace), delete on public.dulces to authenticated;
create policy "admin lee" on public.dulces for select to authenticated using (public.es_admin());
create policy "admin borra" on public.dulces for delete to authenticated using (public.es_admin());

-- Para moderar un mensaje a la vez.
create function public.ver_mensaje(dulce uuid)
returns table (mensaje text, cancion text, enlace text)
language sql security definer set search_path = '' stable
as $$
  select d.mensaje, d.cancion, d.enlace from public.dulces d
  where d.id = dulce and public.es_admin()
$$;

revoke all on function public.es_admin(), public.ver_mensaje(uuid) from public;
grant execute on function public.es_admin(), public.ver_mensaje(uuid) to authenticated;
-- El contador de la invitación también debe funcionar con sesión de admin.
grant execute on function public.esta_liberada(), public.contar_dulces(), public.abrir_pinata() to authenticated;

create function public.liberar(valor boolean) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.es_admin() then raise exception 'sin permiso'; end if;
  update public.estado set liberada = valor where id;
end $$;
revoke all on function public.liberar(boolean) from public;
grant execute on function public.liberar(boolean) to authenticated;

-- Para proyectar los mensajes desde /admin sin necesidad de liberar la piñata pública.
create function public.proyectar_pinata()
returns table (nombre text, regalo text, mensaje text, cancion text, enlace text)
language sql security definer set search_path = '' stable
as $$
  select d.nombre, d.regalo, d.mensaje, d.cancion, d.enlace
  from public.dulces d
  where public.es_admin()
  order by d.creado
$$;
revoke all on function public.proyectar_pinata() from public;
grant execute on function public.proyectar_pinata() to authenticated;

-- Último paso: crea los dos usuarios en Authentication > Users y luego ejecuta,
-- con sus correos:
-- insert into public.admins select id from auth.users where email in ('tu@correo.com', 'jefe@correo.com');
