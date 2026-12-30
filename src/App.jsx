import { useEffect, useState } from 'react'
import { FIESTA, LOGO } from './config'
import { DEMO, contarDulces, estaLiberada } from './datos'
import Fiesta from './Fiesta'
import Pinata from './Pinata'
import Formulario from './Formulario'
import Compartir from './Compartir'
import Icono from './Iconos'
import { Pueblo } from './Adornos'

const fecha = new Date(FIESTA.inicio)
const zona = { timeZone: 'America/Mexico_City' }
const DIA = fecha.toLocaleDateString('es-MX', { ...zona, weekday: 'long', day: 'numeric', month: 'long' })
const HORA = fecha.toLocaleTimeString('es-MX', { ...zona, hour: 'numeric', minute: '2-digit' })

const CONFETI = Array.from({ length: 24 }, (_, i) => ({
  '--x': `${(i % 2 ? 1 : -1) * (15 + ((i * 19) % 45))}vw`,
  '--y': `${-12 - ((i * 11) % 28)}vh`,
  '--g': `${(i * 47) % 360}deg`,
  background: i % 3 === 0 ? '#ffd782' : i % 3 === 1 ? '#e8c87a' : '#fff3d1',
  width: 6 + (i % 3) * 3,
  height: 6 + (i % 2) * 3,
  borderRadius: i % 2 === 0 ? '50%' : 2,
  animationDelay: `${(i % 5) * 0.04}s`,
}))

function ConfetiOro() {
  return <div className="lluvia" aria-hidden="true">{CONFETI.map((s, i) => <i key={i} style={s} />)}</div>
}

function Cuenta({ ahora }) {
  const s = Math.max(0, Math.floor((fecha - ahora) / 1000))
  const partes = [[Math.floor(s / 86400), 'Días'], [Math.floor(s / 3600) % 24, 'Horas'], [Math.floor(s / 60) % 60, 'Min'], [s % 60, 'Seg']]
  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {partes.map(([n, t]) => (
        <div key={t} className="ficha">
          <div className="titulo text-3xl tabular-nums text-[#ffd782]">{n}</div>
          <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-100/60">{t}</div>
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
      <header className="pt-8 text-center">
        <img src={LOGO} alt={FIESTA.empresa ? `Logo de ${FIESTA.empresa}` : FIESTA.titulo} className="mx-auto h-14 object-contain opacity-95" />
        {FIESTA.empresa && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200/80">{FIESTA.empresa}</p>}
        <h1 className="titulo letrero mt-3 text-[2.75rem] leading-[1.02] sm:text-5xl">{FIESTA.titulo}</h1>
      </header>

      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full bg-[radial-gradient(circle,rgba(255,215,130,0.14),transparent_70%)] blur-2xl" />
        <Pinata dulces={total} golpe={golpe} onClick={tocar} />
      </div>

      {!abierta ? (
        <p className="animate-pulse text-center text-base text-amber-100/80">Toca la piñata para ver tu invitación</p>
      ) : (
        <div className="aparece space-y-6">
          <section className="boleto text-center">
            <p className="titulo text-3xl first-letter:uppercase">{DIA}</p>
            <p className="mt-2 inline-block rounded-full border border-[rgba(255,215,130,0.3)] bg-[#ffd782]/10 px-4 py-1 text-sm font-semibold text-[#ffd782]">{HORA}</p>
            <div className="corte" />
            <Icono n="lugar" className="h-6 w-6" />
            <p className="mt-1.5 text-lg font-semibold text-[#fff6e0]">{FIESTA.lugar}</p>
            <p className="text-sm text-amber-100/65">{FIESTA.direccion}</p>
            {FIESTA.mapaEmbed && (
              <iframe
                src={FIESTA.mapaEmbed}
                title="Mapa del lugar"
                className="mt-4 h-52 w-full rounded-xl border border-[rgba(255,215,130,0.2)]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
            {FIESTA.mapa && (
              <a href={FIESTA.mapa} target="_blank" rel="noreferrer" className="boton boton-turquesa mt-3 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm">
                <Icono n="mapa" className="h-4 w-4" />
                Abrir en Maps
              </a>
            )}
          </section>
          {!yaEsHora && <Cuenta ahora={ahora} />}

          <div className="flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,215,130,0.2)] bg-white/[0.03] px-4 py-1.5 text-sm text-amber-100/85">
              <b className="titulo text-xl tabular-nums text-[#ffd782]">{total}</b>
              <span>{total === 1 ? 'dulce' : 'dulces'} en la piñata</span>
            </p>
          </div>

          {listo ? (
            <section className="papel-crema space-y-3 p-6 text-center">
              <ConfetiOro />
              <Icono n="si" className="h-12 w-12" />
              <p className="titulo text-2xl text-[#fff6e0]">¡Tu dulce ya está dentro!</p>
              <p className="text-sm text-amber-100/70">Se abrirá el día de la fiesta.</p>
              <button onClick={() => setListo(false)} className="text-sm text-[#ffd782] underline underline-offset-4">Registrar a otra persona</button>
            </section>
          ) : (
            <section className="papel-crema px-4 py-6 sm:px-5">
              <h2 className="titulo mb-1 text-2xl text-[#fff6e0]">Confirma y llena la piñata</h2>
              <p className="mb-5 text-sm text-amber-100/65">Confirma antes del {FIESTA.confirmarAntes}. Los mensajes son sorpresa hasta la fiesta.</p>
              <Formulario onListo={() => { setListo(true); actualizar() }} />
            </section>
          )}

          <Compartir />
        </div>
      )}
      <Pueblo />
      {DEMO && <p className="mt-10 text-center text-xs text-white/50">Modo demo: los datos solo se guardan en este navegador.</p>}
      <footer className="mt-10 text-center text-xs tracking-wide text-amber-100/40">
        Powered by BidaiaExe, 2026.
      </footer>
    </main>
  )
}
