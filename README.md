# Piñata de deseos

Invitación digital interactiva para la posada y fiesta de año nuevo del trabajo. Los invitados confirman asistencia y llenan una piñata virtual con mensajes, regalos y canciones que se revelan en la fiesta. React, Vite, Tailwind y Supabase.

## Probar en tu computadora (modo demo)
    npm install
    npm run dev
Agrega `?abrir` al final de la URL, o libera la piñata en `/admin`, para ensayar la apertura.

## Conectar Supabase
1. Crea un proyecto y ejecuta `supabase/schema.sql` en el SQL Editor.
2. Copia `.env.example` a `.env.local` y pon la URL del proyecto y la llave pública (anon o publishable).
   Nunca uses la llave `service_role` ni una llave secreta.

## Publicar en Vercel
1. Sube el repo a GitHub e impórtalo en Vercel (lo detecta como Vite).
2. Agrega las tres variables de `.env.example` y despliega.

## Personalizar
- Datos de la fiesta: `src/config.js`
- Logo: `VITE_LOGO_URL` (vacía = logo genérico). Después de cambiarla hay que volver a desplegar.

## Organización
- Confirmados y aportes: `supabase/organizador.sql`
- Borrar un mensaje: Supabase > Table Editor > `dulces` (ahí el dueño del proyecto sí ve los mensajes).
- Cualquiera con el enlace puede agregar dulces: compártelo solo con el equipo.

## Panel de organización (`/admin`)
1. Ejecuta `supabase/admin.sql` después de `schema.sql`.
2. En Supabase > Authentication > Users, crea los dos usuarios (tú y tu jefe) con correo y contraseña, marcados como confirmados.
3. Ejecuta el `insert into public.admins` del final de `admin.sql` con esos correos.
4. Desactiva el registro de usuarios nuevos en la configuración de Authentication.
5. Entra desde el celular a `tu-sitio.vercel.app/admin`.

## El día de la fiesta
1. Abre la invitación en la computadora conectada al proyector.
2. Desde tu celular, entra a `/admin` y toca "Liberar la piñata".
3. En unos segundos aparece "¡A romper la piñata!": tres golpes y los mensajes salen uno por uno (también con las flechas del teclado).
