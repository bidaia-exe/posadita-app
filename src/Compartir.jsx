import { useState } from 'react'
import { FIESTA } from './config'
import Icono from './Iconos'

export default function Compartir() {
  const [copiado, setCopiado] = useState(false)
  const url = typeof location !== 'undefined' ? location.origin : 'https://posadita-app.vercel.app'
  const mensaje = `✨ ¡Estás invitado a la ${FIESTA.titulo}! Sábado 2 de enero, 7:00 p.m. en ${FIESTA.lugar}. Confirma y deja tu dulce en la piñata: ${url}`
  const waHref = `https://wa.me/?text=${encodeURIComponent(mensaje)}`

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <section className="papel-crema flex flex-col gap-3 p-4">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/75">
        Compartir invitación
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="boton boton-ambar flex items-center justify-center gap-2 px-4 py-2.5 text-sm"
        >
          <Icono n="whatsapp" className="h-4 w-4" />
          Enviar por WhatsApp
        </a>
        <button
          type="button"
          onClick={copiar}
          className="boton boton-turquesa flex items-center justify-center gap-2 px-4 py-2.5 text-sm"
        >
          <Icono n="check" className="h-4 w-4" />
          {copiado ? '¡Copiado!' : 'Copiar enlace + mensaje'}
        </button>
      </div>
    </section>
  )
}
