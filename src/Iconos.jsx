// Íconos unificados: line-art dorado con el mismo trazo y contenedor.
const DIBUJOS = {
  ponche: (
    <>
      <path d="M5 10h11v5a5.5 5.5 0 0 1-11 0v-5Z" />
      <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 6.5c0-1 .8-1.5.8-2.5M12 6.5c0-1 .8-1.5.8-2.5" />
    </>
  ),
  estrella: (
    <path d="M12 3l2.6 5.6 6.2.8-4.5 4.3 1.1 6.1L12 16.8l-5.4 3 1.1-6.1L3.2 9.4l6.2-.8L12 3Z" />
  ),
  abrazo: (
    <>
      <circle cx="8.5" cy="7.5" r="2.5" />
      <circle cx="15.5" cy="7.5" r="2.5" />
      <path d="M4 19v-2.5a4 4 0 0 1 4-4h1.2l2.8 2.5 2.8-2.5H16a4 4 0 0 1 4 4V19" />
    </>
  ),
  trebol: (
    <>
      <path d="M12 12.5c0 4 1 6.5 3.5 8.5" />
      <path d="M12 12c-3.5 0-5.5-2.5-4-5s4.5-.5 4 2c-.5-2.5 2.5-4.5 4-2s-.5 5-4 5Z" />
      <path d="M12 12c0 3.5-2.5 5.5-5 4s-.5-4.5 2-4c-2.5.5-4.5-2.5-2-4s5 .5 5 4Z" />
      <path d="M12 12c0 3.5 2.5 5.5 5 4s.5-4.5-2-4c2.5.5 4.5-2.5 2-4s-5 .5-5 4Z" />
    </>
  ),
  corazon: (
    <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.8A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  ),
  cohete: (
    <>
      <path d="M12 3c3.5 2.8 4.5 7 3.2 11.5H8.8C7.5 10 8.5 5.8 12 3Z" />
      <circle cx="12" cy="9.5" r="1.4" />
      <path d="M8.8 12.5 5.5 16l3.3-.5M15.2 12.5l3.3 3.5-3.3-.5" />
      <path d="M10.5 14.5c0 2 .6 3.5 1.5 5 .9-1.5 1.5-3 1.5-5" />
    </>
  ),
  lugar: (
    <>
      <path d="M12 21s-6-5.5-6-10.5a6 6 0 1 1 12 0C18 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2" />
    </>
  ),
  musica: (
    <>
      <path d="M9 17V6l10-2v11" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
    </>
  ),
  si: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.3 2.3 2.4 4.7-5" />
    </>
  ),
  no: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  mapa: (
    <>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.5 19.5 6 15.2A7.5 7.5 0 1 1 8.8 18L4.5 19.5Z" />
      <path d="M9.5 9.5c.3 1.7 2.3 3.7 4 4l1.2-.8 1.5.8c-.3 1.1-1.3 1.7-2.4 1.5-2.7-.5-5.3-3.1-5.8-5.8-.2-1.1.4-2.1 1.5-2.4l.8 1.5-.8 1.2Z" />
    </>
  ),
}

export default function Icono({ n, className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 text-[#e8c87a] ${className}`}
    >
      {DIBUJOS[n]}
    </svg>
  )
}
