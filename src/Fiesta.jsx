import { useEffect, useMemo, useState } from 'react'
import { REGALOS } from './config'
import { abrirPinata } from './datos'
import { Focos, PapelPicado } from './Adornos'
import Icono from './Iconos'
import Pinata from './Pinata'

const COLORES = ['#ff4d8d', '#ffb627', '#22c7b8', '#8b5cf6', '#ff6b35', '#3b82f6', '#84cc16']

function Lluvia() {
  const piezas = useMemo(() => Array.from({ length: 90 }, (_, i) => ({
    '--x': `${(Math.random() - 0.5) * 100}vw`,
    '--y': `${-10 - Math.random() * 35}vh`,
    '--g': `${Math.random() * 900 - 450}deg`,
    background: COLORES[i % 7],
    width: 8 + (i % 3) * 5,
    height: i % 4 === 0 ? 8 + (i % 3) * 5 : 8,
    borderRadius: i % 4 === 0 ? '50%' : 2,
    animationDelay: `${Math.random() * 0.25}s`,
  })), [])
  return <div className="lluvia" aria-hidden="true">{piezas.map((s, i) => <i key={i} style={s} />)}</div>
}

export default function Fiesta({ cargar = abrirPinata, alVolver }) {
  const [golpes, setGolpes] = useState(0)
  const [sacude, setSacude] = useState(false)
  const [lista, setLista] = useState(null)
  const [paso, setPaso] = useState(0)
  const [error, setError] = useState('')
  const [completa, setCompleta] = useState(false)

  async function abrir() {
    setError('')
    try {
      setLista(await cargar())
    } catch {
      setError('No se pudo abrir la piñata.')
    }
  }

  useEffect(() => {
    const cambio = () => setCompleta(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', cambio)
    return () => document.removeEventListener('fullscreenchange', cambio)
  }, [])

  function pantallaCompleta() {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.()
  }

  function golpear() {
    if (sacude || golpes >= 3) return
    setSacude(true)
    setGolpes(golpes + 1)
    navigator.vibrate?.(80)
    setTimeout(() => { setSacude(false); if (golpes === 2) abrir() }, 550)
  }

  useEffect(() => {
    if (!lista) return
    const tecla = (e) => {
      if (e.key === 'ArrowRight') setPaso((p) => Math.min(p + 1, lista.length))
      if (e.key === 'ArrowLeft') setPaso((p) => Math.max(p - 1, 0))
    }
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }, [lista])

  const m = lista?.[paso]
  const canciones = lista?.filter((d) => d.cancion || d.enlace) ?? []

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 pb-8">
      {alVolver && (
        <div className="flex items-center justify-between pt-3 text-sm">
          <button type="button" onClick={alVolver} className="underline opacity-70 hover:opacity-100">← Volver al panel</button>
          <button type="button" onClick={pantallaCompleta} className="underline opacity-70 hover:opacity-100">
            {completa ? 'Salir de pantalla completa' : 'Pantalla completa'}
          </button>
        </div>
      )}
      <div className="mx-auto w-full max-w-xl"><PapelPicado /><Focos /></div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        {!lista ? (
          <>
            <h1 className="titulo letrero text-5xl md:text-7xl">¡A romper la piñata!</h1>
            <div className="w-full max-w-sm md:max-w-md">
              <Pinata dulces={35} golpe={sacude} grietas={golpes} onClick={golpear} />
            </div>
            <p className="text-xl" role="status">{golpes < 3 ? `Golpéala: ${golpes === 2 ? 'falta 1' : `faltan ${3 - golpes}`}` : '¡Se rompe!'}</p>
            {error && <button onClick={abrir} className="boton boton-ambar px-6 py-3">{error} Reintentar</button>}
          </>
        ) : (
          <>
            <Lluvia />
            {lista.length === 0 ? (
              <p className="titulo text-3xl">La piñata está vacía.</p>
            ) : m ? (
              <>
                <article key={paso} className="cae papel-crema w-full max-w-3xl p-8 md:p-12">
                  <Icono n={m.regalo} className="h-24 w-24 md:h-32 md:w-32" />
                  <p className="mt-4 break-words text-2xl md:text-4xl">{m.mensaje}</p>
                  <p className="titulo mt-4 break-words text-3xl md:text-4xl">{m.nombre}</p>
                  <p className="mt-1 opacity-60">regaló {REGALOS.find((r) => r.id === m.regalo)?.nombre.toLowerCase()}</p>
                  {m.cancion && <p className="mt-4 flex items-center justify-center gap-2 break-words text-xl font-bold"><Icono n="musica" />{m.cancion}</p>}
                  {m.enlace && <a href={m.enlace} target="_blank" rel="noreferrer" className="boton boton-turquesa mt-4 inline-block px-6 py-2">Escuchar</a>}
                </article>
                <div className="flex items-center gap-4">
                  <button onClick={() => setPaso(paso - 1)} disabled={paso === 0} className="boton boton-ambar px-5 py-3 disabled:opacity-40">Anterior</button>
                  <span className="tabular-nums">{paso + 1} de {lista.length}</span>
                  <button onClick={() => setPaso(paso + 1)} className="boton boton-rosa px-5 py-3">{paso + 1 === lista.length ? 'Playlist' : 'Siguiente'}</button>
                </div>
              </>
            ) : (
              <>
                <h2 className="titulo letrero text-4xl md:text-6xl">La playlist de la fiesta</h2>
                <ul className="grid w-full gap-3 text-left md:grid-cols-2">
                  {canciones.map((d, i) => (
                    <li key={i} className="papel-crema flex items-center gap-3 p-4">
                      <Icono n="musica" className="h-8 w-8" />
                      <span className="min-w-0 flex-1 break-words"><b>{d.cancion || 'Canción'}</b><br /><span className="opacity-60">{d.nombre}</span></span>
                      {d.enlace && <a href={d.enlace} target="_blank" rel="noreferrer" className="font-bold underline">Escuchar</a>}
                    </li>
                  ))}
                </ul>
                {canciones.length === 0 && <p>Nadie dejó canción.</p>}
                <button onClick={() => setPaso(0)} className="boton boton-ambar px-6 py-3">Ver mensajes de nuevo</button>
              </>
            )}
          </>
        )}
      </div>
    </main>
  )
}
