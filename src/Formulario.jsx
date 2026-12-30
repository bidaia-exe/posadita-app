import { useState } from 'react'
import { APORTES, REGALOS } from './config'
import { guardarDulce } from './datos'
import Icono from './Iconos'

const VACIO = { nombre: '', asiste: true, aporta: '', regalo: 'estrella', mensaje: '', cancion: '', enlace: '' }
const ENLACE_VALIDO = /^https:\/\/((open\.)?spotify\.com|spotify\.link|(www\.|music\.|m\.)?youtube\.com|youtu\.be)\//

const campo = 'campo'

export default function Formulario({ onListo }) {
  const [d, setD] = useState(VACIO)
  const [estado, setEstado] = useState('')
  const [enviando, setEnviando] = useState(false)
  const pon = (k) => (e) => setD({ ...d, [k]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    const limpio = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]))
    if (!limpio.nombre || !limpio.mensaje) return setEstado('Escribe tu nombre y un mensaje.')
    if (limpio.enlace && !ENLACE_VALIDO.test(limpio.enlace)) return setEstado('El enlace debe ser de Spotify o YouTube y empezar con https://')
    if (!limpio.asiste) limpio.aporta = ''
    setEnviando(true)
    setEstado('')
    try {
      await guardarDulce(limpio)
      onListo()
    } catch {
      setEstado('No se pudo guardar. Revisa tu conexión e intenta otra vez.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      <label className="block text-sm font-semibold text-amber-100/90">Tu nombre
        <input className={campo} value={d.nombre} onChange={pon('nombre')} maxLength={60} autoComplete="name" placeholder="Ej. Mariana García" />
      </label>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          aria-pressed={d.asiste === true}
          onClick={() => setD({ ...d, asiste: true })}
          className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${
            d.asiste
              ? 'border-[#ffd782]/80 bg-[#ffd782]/15 text-[#fff6e0] ring-2 ring-[#ffd782]/20'
              : 'border-white/15 bg-white/[0.03] text-white/70 hover:border-white/30'
          }`}
        >
          <Icono n="si" className={`h-4 w-4 ${d.asiste ? 'text-[#ffd782]' : 'text-white/50'}`} />
          ¡Sí voy!
        </button>
        <button
          type="button"
          aria-pressed={d.asiste === false}
          onClick={() => setD({ ...d, asiste: false })}
          className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${
            !d.asiste
              ? 'border-white/35 bg-white/10 text-white ring-1 ring-white/20'
              : 'border-white/15 bg-white/[0.03] text-white/60 hover:border-white/30'
          }`}
        >
          <Icono n="no" className={`h-4 w-4 ${!d.asiste ? 'text-white/80' : 'text-white/40'}`} />
          No podré ir
        </button>
      </div>

      {d.asiste && (
        <label className="block text-sm font-semibold text-amber-100/90">¿Qué vas a llevar? (opcional)
          <select className={campo} value={d.aporta} onChange={pon('aporta')}>
            <option value="">Aún no sé</option>
            {APORTES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      )}

      <fieldset>
        <legend className="text-sm font-semibold text-amber-100/90">Elige tu regalo</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {REGALOS.map((r) => {
            const activo = d.regalo === r.id
            return (
              <button
                type="button"
                key={r.id}
                aria-pressed={activo}
                onClick={() => setD({ ...d, regalo: r.id })}
                className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition duration-200 ${
                  activo
                    ? 'scale-[1.03] border-[#ffd782]/85 bg-[#ffd782]/12 text-[#fff6e0] ring-2 ring-[#ffd782]/25'
                    : 'border-[rgba(255,215,130,0.16)] bg-white/[0.025] text-white/80 hover:border-[rgba(255,215,130,0.38)]'
                }`}
              >
                {activo && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ffd782] text-[#141013]">
                    <Icono n="check" className="h-2.5 w-2.5 text-[#141013]" />
                  </span>
                )}
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ffd782]/10">
                  <Icono n={r.id} className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold">{r.nombre}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <label className="block text-sm font-semibold text-amber-100/90">Tu deseo para el equipo
        <div className="relative mt-1.5">
          <textarea
            className={`${campo} mt-0 pb-7`}
            rows={3}
            value={d.mensaje}
            onChange={pon('mensaje')}
            maxLength={240}
            placeholder="Escribe un mensaje sorpresa para abrirlo en la fiesta…"
          />
          <span className="pointer-events-none absolute bottom-2 right-3 text-xs tabular-nums text-amber-100/50">
            {d.mensaje.length}/240
          </span>
        </div>
      </label>

      <label className="block text-sm font-semibold text-amber-100/90">Una canción que te encante
        <input className={campo} value={d.cancion} onChange={pon('cancion')} maxLength={100} placeholder="Canción y artista" />
      </label>
      <label className="block text-sm font-semibold text-amber-100/90">Enlace de Spotify o YouTube (opcional)
        <input className={campo} value={d.enlace} onChange={pon('enlace')} maxLength={200} inputMode="url" placeholder="https://open.spotify.com/… o https://youtu.be/…" />
      </label>

      {estado && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/15 p-3 text-sm text-red-200">{estado}</p>}

      <button disabled={enviando} className="boton boton-rosa w-full py-3.5 text-base disabled:opacity-60">
        {enviando ? 'Guardando…' : 'Meter mi dulce a la piñata'}
      </button>
    </form>
  )
}
