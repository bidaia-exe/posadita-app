-- Para quien organiza: confirmados y aportaciones (no muestra los mensajes).
-- Toma el último registro de cada nombre.
select nombre, asiste, aporta
from (
  select distinct on (lower(btrim(nombre))) nombre, asiste, aporta
  from public.dulces
  order by lower(btrim(nombre)), creado desc
) ultimos
order by asiste desc, nombre;
