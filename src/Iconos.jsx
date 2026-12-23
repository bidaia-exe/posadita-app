// Íconos propios: trazo tinta y relleno plano, como recortes de papel.
const T = '#1e1b4b'
const DIBUJOS = {
  ponche: <><path d="M10 16h22v12a11 11 0 0 1-22 0z" fill="#d9603b"/><path d="M32 19h3a6 6 0 0 1 0 12h-4" fill="none"/><path d="M13 22h16" stroke="#ffd166"/><path d="M17 11c-3-3 3-5 0-8M25 11c-3-3 3-5 0-8" fill="none"/></>,
  estrella: <path d="M22 3l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" fill="#ffc43d"/>,
  abrazo: <><circle cx="15" cy="11" r="6" fill="#22c7b8"/><circle cx="29" cy="11" r="6" fill="#ff4d8d"/><path d="M5 40V29c0-12 17-13 19-3v14z" fill="#22c7b8"/><path d="M39 40V29c0-12-17-13-19-3v3l9 5v6z" fill="#ff4d8d"/></>,
  trebol: <><path d="M23 24c3 7 5 11 10 16" fill="none"/>{[0, 90, 180, 270].map((g) => <path key={g} transform={`rotate(${g} 22 21)`} d="M22 21C10 14 14 3 22 9c8-6 12 5 0 12z" fill="#63b84a"/>)}</>,
  corazon: <><path d="M22 39C-6 22 9-2 22 12 35-2 50 22 22 39z" fill="#ff4d8d"/><path d="M11 15c1-4 4-5 6-4" fill="none" stroke="#fff"/></>,
  cohete: <><path d="M22 3c10 8 10 19 6 28H16C12 22 12 11 22 3z" fill="#f4f1ff"/><circle cx="22" cy="16" r="4" fill="#3b82f6"/><path d="M16 23l-8 12 9-3M28 23l8 12-9-3" fill="#ff4d8d"/><path d="M18 33c0 4 2 6 4 9 2-3 4-5 4-9z" fill="#ffc43d"/></>,
  lugar: <><path d="M22 41S8 27 8 17a14 14 0 0 1 28 0c0 10-14 24-14 24z" fill="#ff4d8d"/><circle cx="22" cy="17" r="5" fill="#fff"/></>,
  musica: <><path d="M17 33V9l20-5v24" fill="none"/><ellipse cx="11" cy="34" rx="6" ry="5" fill="#8b5cf6"/><ellipse cx="31" cy="29" rx="6" ry="5" fill="#8b5cf6"/></>,
  si: <><circle cx="22" cy="22" r="18" fill="#22c7b8"/><path d="M13 23l6 6 12-13" fill="none"/></>,
  no: <><circle cx="22" cy="22" r="18" fill="#d8d2e8"/><path d="M15 15l14 14M29 15L15 29" fill="none"/></>,
}

export default function Icono({ n, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className={`inline-block shrink-0 ${className}`} stroke={T} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {DIBUJOS[n]}
    </svg>
  )
}
