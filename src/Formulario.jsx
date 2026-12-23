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
      <label className="block font-bold">Tu nombre
        <input className={campo} value={d.nombre} onChange={pon('nombre')} maxLength={60} autoComplete="name" />
      </label>

      <div className="grid grid-cols-2 gap-3">
        {[[true, '¡Sí voy!', 'si'], [false, 'No podré ir', 'no']].map(([valor, texto, icono]) => (
          <button type="button" key={texto} aria-pressed={d.asiste === valor} onClick={() => setD({ ...d, asiste: valor })}
            className="opcion flex items-center justify-center gap-2 py-3 font-bold">
            <Icono n={icono} />{texto}
          </button>
        ))}
      </div>

      {d.asiste && (
        <label className="block font-bold">¿Qué vas a llevar? (opcional)
          <select className={campo} value={d.aporta} onChange={pon('aporta')}>
            <option value="">Aún no sé</option>
            {APORTES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      )}

      <fieldset>
        <legend className="font-bold">Elige tu regalo</legend>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {REGALOS.map((r) => (
            <button type="button" key={r.id} aria-pressed={d.regalo === r.id} onClick={() => setD({ ...d, regalo: r.id })}
              className="opcion flex flex-col items-center gap-1 py-3">
              <Icono n={r.id} className="h-11 w-11" /><span className="text-sm font-bold">{r.nombre}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block font-bold">Tu deseo para el equipo
        <textarea className={campo} rows={3} value={d.mensaje} onChange={pon('mensaje')} maxLength={240} />
        <span className="text-sm opacity-60">{d.mensaje.length}/240</span>
      </label>

      <label className="block font-bold">Una canción que te encante
        <input className={campo} value={d.cancion} onChange={pon('cancion')} maxLength={100} placeholder="Canción y artista" />
      </label>
      <label className="block font-bold">Enlace (opcional)
        <input className={campo} value={d.enlace} onChange={pon('enlace')} maxLength={200} inputMode="url" placeholder="https://open.spotify.com/…" />
      </label>

      {estado && <p role="alert" className="rounded-xl bg-red-100 text-red-800 p-3">{estado}</p>}

      <button disabled={enviando} className="boton boton-rosa w-full py-4 text-lg disabled:opacity-60">
        {enviando ? 'Guardando…' : 'Meter mi dulce a la piñata'}
      </button>
    </form>
  )
}
