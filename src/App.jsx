import { useEffect, useState } from 'react'
import { FIESTA, LOGO } from './config'
import { DEMO, contarDulces, estaLiberada } from './datos'
import Fiesta from './Fiesta'
import Pinata from './Pinata'
import Formulario from './Formulario'
import Icono from './Iconos'
import { Focos, PapelPicado, Pueblo } from './Adornos'

const fecha = new Date(FIESTA.inicio)
const zona = { timeZone: 'America/Mexico_City' }
const DIA = fecha.toLocaleDateString('es-MX', { ...zona, weekday: 'long', day: 'numeric', month: 'long' })
const HORA = fecha.toLocaleTimeString('es-MX', { ...zona, hour: 'numeric', minute: '2-digit' })

function Cuenta({ ahora }) {
  const s = Math.max(0, Math.floor((fecha - ahora) / 1000))
  const partes = [[Math.floor(s / 86400), 'días'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']]
  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {partes.map(([n, t]) => (
        <div key={t} className="ficha">
          <div className="titulo text-2xl tabular-nums">{n}</div>
          <div className="text-xs font-bold uppercase opacity-60">{t}</div>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const [golpe, setGolpe] = useState(false)
  const [total, setTotal] = useState(0)
  const [listo, setListo] = useState(false)
  const [liberada, setLiberada] = useState(false)
  const [ahora, setAhora] = useState(Date.now())

  const actualizar = () => contarDulces().then(setTotal).catch(() => {})

  useEffect(() => {
    actualizar()
    const revisar = () => estaLiberada().then(setLiberada).catch(() => {})
    revisar()
    const t = setInterval(() => setAhora(Date.now()), 1000)
    const r = setInterval(revisar, 10000)
    return () => { clearInterval(t); clearInterval(r) }
  }, [])

  const yaEsHora = ahora >= fecha.getTime()

  function tocar() {
    setGolpe(true)
    setTimeout(() => { setGolpe(false); setAbierta(true) }, 500)
  }

  if (liberada) return <Fiesta />

  return (
    <main className="mx-auto max-w-md px-5 pb-16">
      <PapelPicado />
      <Focos />
      <header className="pt-2 text-center">
        <img src={LOGO} alt={`Logo de ${FIESTA.empresa}`} className="mx-auto h-16 object-contain" />
        <p className="mt-2 text-sm font-bold uppercase tracking-[0.25em] text-amber-200">{FIESTA.empresa}</p>
        <h1 className="titulo letrero mt-2 text-5xl leading-none">{FIESTA.titulo}</h1>
      </header>

      <Pinata dulces={total} golpe={golpe} onClick={tocar} />

      {!abierta ? (
        <p className="animate-pulse text-center text-lg">Toca la piñata para ver tu invitación</p>
      ) : (
        <div className="aparece space-y-8">
          <section className="boleto text-center">
            <p className="titulo text-3xl first-letter:uppercase">{DIA}</p>
            <p className="mt-1 inline-block rounded-full bg-indigo-950 px-4 py-1 font-bold text-amber-300">{HORA}</p>
            <div className="corte" />
            <Icono n="lugar" className="h-9 w-9" />
            <p className="text-lg font-bold">{FIESTA.lugar}</p>
            <p className="opacity-70">{FIESTA.direccion}</p>
            {FIESTA.mapaEmbed && (
              <iframe
                src={FIESTA.mapaEmbed}
                title="Mapa del lugar"
                className="mt-4 h-56 w-full rounded-xl border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
            {FIESTA.mapa && <a href={FIESTA.mapa} target="_blank" rel="noreferrer" className="boton boton-turquesa mt-3 inline-block px-6 py-2">Ver mapa</a>}
          </section>
          {!yaEsHora && <Cuenta ahora={ahora} />}

          <p className="text-center text-lg"><b className="titulo text-3xl text-amber-300">{total}</b> {total === 1 ? 'dulce' : 'dulces'} en la piñata</p>

          {listo ? (
            <section className="papel-crema space-y-3 p-6 text-center">
              <Icono n="si" className="h-14 w-14" />
              <p className="titulo text-2xl">¡Tu dulce ya está dentro!</p>
              <p>Se abrirá el día de la fiesta.</p>
              <button onClick={() => setListo(false)} className="underline">Registrar a otra persona</button>
            </section>
          ) : (
            <section className="papel-crema px-4 py-6">
              <h2 className="titulo mb-1 text-2xl">Confirma y llena la piñata</h2>
              <p className="mb-5 opacity-70">Confirma antes del {FIESTA.confirmarAntes}. Los mensajes son sorpresa hasta la fiesta.</p>
              <Formulario onListo={() => { setListo(true); actualizar() }} />
            </section>
          )}
        </div>
      )}
      <Pueblo />
      {DEMO && <p className="mt-10 text-center text-xs text-white/50">Modo demo: los datos solo se guardan en este navegador.</p>}
    </main>
  )
}
