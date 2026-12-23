// Cambia aquí los datos de la fiesta (los actuales son de ejemplo).
export const FIESTA = {
  empresa: 'Nombre de la empresa',
  titulo: 'Posada de Año Nuevo',
  inicio: '2027-01-02T19:00:00-06:00', // si cambias la hora, cambia también supabase/schema.sql
  lugar: 'Salón por confirmar',
  direccion: 'Calle y número, ciudad',
  mapa: '', // pega el enlace de Google Maps
  confirmarAntes: '31 de diciembre',
}

// Vacío = logo genérico (public/logo-generico.svg)
export const LOGO = import.meta.env.VITE_LOGO_URL || '/logo-generico.svg'

export const REGALOS = [
  { id: 'ponche', nombre: 'Ponche' },
  { id: 'estrella', nombre: 'Estrella' },
  { id: 'abrazo', nombre: 'Abrazo' },
  { id: 'trebol', nombre: 'Suerte' },
  { id: 'corazon', nombre: 'Cariño' },
  { id: 'cohete', nombre: 'Éxito' },
]

export const APORTES = ['Ponche', 'Comida', 'Botana', 'Refrescos', 'Hielo y desechables', 'Postre']
