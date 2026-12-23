import { useEffect, useState } from 'react'
import { DEMO, borrarDulce, entrar, estaLiberada, haySesion, liberar, listarDulces, salir, verMensaje } from './datos'
import Icono from './Iconos'

const campo = 'campo'

export default function Admin() {
  const [sesion, setSesion] = useState(null)
  const [lista, setLista] = useState([])
  const [vistos, setVistos] = useState({})
  const [error, setError] = useState('')
  const [liberada, setLiberada] = useState(false)

  async function cargar() {
    setError('')
    try {
      setLista(await listarDulces())
      setLiberada(await estaLiberada())
      setVistos({})
    } catch (e) {
      setError(e.message === 'sin-permiso' ? 'Tu cuenta no tiene acceso al panel.' : 'No se pudo cargar. Intenta otra vez.')
    }
  }

  useEffect(() => {
    haySesion().then((s) => { setSesion(s); if (s) cargar() })
  }, [])

  async function iniciar(e) {
    e.preventDefault()
    setError('')
    const f = new FormData(e.target)
    try {
      await entrar(f.get('email'), f.get('password'))
      setSesion(true)
      cargar()
    } catch {
      setError('Correo o contraseña incorrectos.')
    }
  }

  async function mostrar(id) {
    if (vistos[id]) return setVistos({ ...vistos, [id]: null })
    try {
      const m = await verMensaje(id)
      setVistos({ ...vistos, [id]: m })
    } catch {
      setError('No se pudo abrir el mensaje.')
    }
  }

  async function borrar(d) {
    if (!confirm(`¿Borrar el registro de ${d.nombre}? No se puede deshacer.`)) return
    try {
      await borrarDulce(d.id)
      cargar()
    } catch {
      setError('No se pudo borrar.')
    }
  }

  async function cambiar() {
    const pregunta = liberada ? '¿Volver a cerrar la piñata?' : '¿Liberar la piñata? Todos los que tengan el enlace podrán ver los mensajes y ya no se aceptarán más dulces.'
    if (!confirm(pregunta)) return
    try {
      await liberar(!liberada)
      setLiberada(!liberada)
    } catch {
      setError('No se pudo cambiar. Intenta otra vez.')
    }
  }

  // Si alguien se registró dos veces, para los totales cuenta lo más reciente.
  const unicos = new Map()
  lista.forEach((d) => { const k = d.nombre.trim().toLowerCase(); if (!unicos.has(k)) unicos.set(k, d) })
  const personas = [...unicos.values()]
  const van = personas.filter((d) => d.asiste)
  const aportes = van.reduce((acc, d) => { const k = d.aporta || 'Sin definir'; acc[k] = (acc[k] || 0) + 1; return acc }, {})

  if (sesion === null) return null

  return (
    <main className="mx-auto max-w-md space-y-4 px-5 py-6">
      <h1 className="titulo text-3xl">Panel de la posada</h1>
      {error && <p role="alert" className="rounded-xl bg-red-500/30 p-3">{error}</p>}

      {!sesion ? (
        <form onSubmit={iniciar} className="space-y-3">
          <input name="email" type="email" required placeholder="Correo" aria-label="Correo" autoComplete="username" className={campo} />
          <input name="password" type="password" required placeholder="Contraseña" aria-label="Contraseña" autoComplete="current-password" className={campo} />
          <button className="boton boton-rosa w-full py-3">Entrar</button>
        </form>
      ) : (
        <>
          <button onClick={cambiar} className={`boton w-full py-4 text-lg ${liberada ? 'boton-ambar' : 'boton-rosa'}`}>
            {liberada ? 'Cerrar la piñata' : 'Liberar la piñata'}
          </button>
          <p className="text-center text-sm text-white/70">{liberada ? 'Liberada: ya se puede romper.' : 'Cerrada: los mensajes siguen ocultos.'}</p>
          <div className="grid grid-cols-2 gap-2 text-center">
            {[[van.length, 'van'], [personas.length - van.length, 'no van']].map(([n, t]) => (
              <div key={t} className="ficha"><div className="text-3xl font-bold titulo">{n}</div>{t}</div>
            ))}
          </div>
          {van.length > 0 && (
            <ul className="papel-crema p-4">
              {Object.entries(aportes).map(([k, n]) => <li key={k} className="flex justify-between"><span>{k}</span><b>{n}</b></li>)}
            </ul>
          )}
          <div className="flex justify-between">
            <button onClick={cargar} className="underline">Actualizar</button>
            {!DEMO && <button onClick={async () => { await salir(); setSesion(false); setLista([]) }} className="underline">Salir</button>}
          </div>
          {lista.map((d) => (
            <article key={d.id} className="papel-crema p-4">
              <p className="titulo flex items-center gap-2 break-words text-xl"><Icono n={d.asiste ? 'si' : 'no'} />{d.nombre}<span className="sr-only">{d.asiste ? ' va' : ' no va'}</span></p>
              {d.aporta && <p className="opacity-70">Lleva: {d.aporta}</p>}
              {vistos[d.id] && (
                <div className="mt-2 break-words rounded-xl bg-indigo-950/5 p-3">
                  <p>{vistos[d.id].mensaje}</p>
                  {vistos[d.id].cancion && <p className="flex items-center gap-2 font-bold"><Icono n="musica" />{vistos[d.id].cancion}</p>}
                  {vistos[d.id].enlace && <a href={vistos[d.id].enlace} target="_blank" rel="noreferrer" className="break-all underline">{vistos[d.id].enlace}</a>}
                </div>
              )}
              <div className="mt-3 flex justify-between">
                <button onClick={() => mostrar(d.id)} className="boton boton-ambar px-4 py-2">{vistos[d.id] ? 'Ocultar mensaje' : 'Ver mensaje'}</button>
                <button onClick={() => borrar(d)} className="rounded-lg px-3 py-2 font-bold text-red-700">Borrar</button>
              </div>
            </article>
          ))}
        </>
      )}
      {DEMO && <p className="text-center text-xs text-white/50">Modo demo: sin contraseña y con datos de este navegador.</p>}
    </main>
  )
}
