// Cambia aquí los datos de la fiesta (los actuales son de ejemplo).
export const FIESTA = {
  empresa: '',
  titulo: 'Posada de Año Nuevo',
  inicio: '2027-01-02T19:00:00-06:00', // si cambias la hora, cambia también supabase/schema.sql
  lugar: 'Juana de Medina 6',
  direccion: 'Juana de Medina, 38880 Moroleón, Gto.',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Juana+de+Medina+6,+38880+Morole%C3%B3n,+Gto.', // enlace directo a Google Maps
  mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3745.929970548591!2d-101.19980192571226!3d20.136968981298573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842cfaf2ed674847%3A0x937415964977becc!2sJuana%20de%20Medina%206%2C%20Juana%20de%20Medina%2C%2038880%20Morole%C3%B3n%2C%20Gto.!5e0!3m2!1ses!2smx!4v1798592433165!5m2!1ses!2smx',
  confirmarAntes: '31 de diciembre',
}

// Vacío = logo en public/logoChecosBlanco.webp
export const LOGO = import.meta.env.VITE_LOGO_URL || '/logoChecosBlanco.webp'

export const REGALOS = [
  { id: 'ponche', nombre: 'Ponche' },
  { id: 'estrella', nombre: 'Estrella' },
  { id: 'abrazo', nombre: 'Abrazo' },
  { id: 'trebol', nombre: 'Suerte' },
  { id: 'corazon', nombre: 'Cariño' },
  { id: 'cohete', nombre: 'Éxito' },
]

export const APORTES = ['Ponche', 'Comida', 'Botana', 'Refrescos', 'Hielo y desechables', 'Postre']
