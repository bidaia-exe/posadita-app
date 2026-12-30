import { useEffect, useState } from 'react'
import { DEMO, alRecuperar, borrarDulce, cambiarClave, entrar, estaLiberada, haySesion, liberar, listarDulces, proyectarPinata, recuperarClave, salir, verMensaje } from './datos'
import Fiesta from './Fiesta'
import Icono from './Iconos'

const campo = 'campo'

export default function Admin() {
  const [sesion, setSesion] = useState(null)
  const [lista, setLista] = useState([])
  const [vistos, setVistos] = useState({})
  const [error, setError] = useState('')
  const [aviso, setAviso] = useState('')
  const [liberada, setLiberada] = useState(false)
  const [proyectando, setProyectando] = useState(false)
  const [recuperando, setRecuperando] = useState(() => location.hash.includes('type=recovery'))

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
    const quitar = alRecuperar(() => { setRecuperando(true); setSesion(true) })
    haySesion().then((s) => { setSesion(s); if (s && !location.hash.includes('type=recovery')) cargar() })
    return quitar
  }, [])

  async function iniciar(e) {
    e.preventDefault()
    setError('')
    setAviso('')
    const f = new FormData(e.target)
    try {
      await entrar(f.get('email'), f.get('password'))
      setSesion(true)
      cargar()
    } catch {
      setError('Correo o contraseña incorrectos.')
    }
  }

  async function olvidar(e) {
    const email = e.target.form?.email?.value?.trim()
    setError('')
    setAviso('')
    if (!email) return setError('Escribe tu correo arriba para enviarte el enlace.')
    try {
      await recuperarClave(email)
      setAviso('Revisa tu correo para restablecer tu contraseña.')
    } catch (err) {
      const msg = err?.message || ''
      setError(msg.toLowerCase().includes('rate limit')
        ? 'Límite de correos de Supabase alcanzado. Espera ~1 hora o recrea el usuario en Supabase con "Auto Confirm User".'
        : `No se pudo enviar el correo${msg ? `: ${msg}` : '.'}`)
    }
  }

  async function guardarClave(e) {
    e.preventDefault()
    setError('')
    setAviso('')
    const password = new FormData(e.target).get('password')
    try {
      await cambiarClave(password)
      setRecuperando(false)
      setAviso('Contraseña actualizada.')
      cargar()
    } catch {
      setError('No se pudo actualizar la contraseña (mínimo 6 caracteres).')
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
  const canciones = lista.filter((d) => d.cancion?.trim() || d.enlace?.trim())

  async function copiarPlaylist() {
    const texto = canciones.map((d) => [d.cancion?.trim(), d.enlace?.trim()].filter(Boolean).join(' — ')).join('\n')
    try {
      await navigator.clipboard.writeText(texto)
      setAviso('Playlist copiada al portapapeles.')
    } catch {
      setError('No se pudo copiar la playlist.')
    }
  }

  if (sesion === null) return null
  if (sesion && !recuperando && proyectando) return <Fiesta cargar={proyectarPinata} alVolver={() => setProyectando(false)} />

  const enPanel = sesion && !recuperando

  return (
    <main className={`mx-auto space-y-4 px-5 py-6 ${enPanel ? 'max-w-4xl' : 'max-w-md'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="titulo text-3xl text-[#fff6e0]">Panel de la posada</h1>
        <div className="flex items-center gap-2 text-sm">
          <a href="/" className="boton boton-turquesa px-3 py-1.5">← Invitación</a>
          {enPanel && (
            <>
              <button type="button" onClick={cargar} className="boton boton-turquesa px-3 py-1.5">Actualizar</button>
              {!DEMO && (
                <button type="button" onClick={async () => { await salir(); setSesion(false); setLista([]) }} className="boton boton-ambar px-3 py-1.5">
                  Salir
                </button>
              )}
            </>
          )}
        </div>
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-500/30 p-3">{error}</p>}
      {aviso && <p role="status" className="rounded-xl bg-emerald-500/30 p-3">{aviso}</p>}

      {recuperando ? (
        <form onSubmit={guardarClave} className="space-y-3">
          <input name="password" type="password" required minLength={6} placeholder="Nueva contraseña (mín. 6 caracteres)" aria-label="Nueva contraseña" autoComplete="new-password" className={campo} />
          <button className="boton boton-rosa w-full py-3">Guardar contraseña</button>
        </form>
      ) : !sesion ? (
        <form onSubmit={iniciar} className="space-y-3">
          <input name="email" type="email" required placeholder="Correo" aria-label="Correo" autoComplete="username" className={campo} />
          <input name="password" type="password" required placeholder="Contraseña" aria-label="Contraseña" autoComplete="current-password" className={campo} />
          <button className="boton boton-rosa w-full py-3">Entrar</button>
          {!DEMO && <button type="button" onClick={olvidar} className="block w-full text-center text-sm underline opacity-80">¿Olvidaste tu contraseña?</button>}
        </form>
      ) : (
        <div className="space-y-4 md:grid md:grid-cols-[1fr_20rem] md:items-start md:gap-6 md:space-y-0">
          <div className="space-y-4">
            <button onClick={cambiar} className={`boton w-full py-4 text-lg ${liberada ? 'boton-ambar' : 'boton-rosa'}`}>
              {liberada ? 'Cerrar la piñata' : 'Liberar la piñata'}
            </button>
            <button type="button" onClick={() => setProyectando(true)} className="boton boton-turquesa w-full py-3">
              Proyectar mensajes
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
            {lista.map((d) => (
              <article key={d.id} className="papel-crema p-4">
                <p className="titulo flex items-center gap-2 break-words text-xl"><Icono n={d.asiste ? 'si' : 'no'} />{d.nombre}<span className="sr-only">{d.asiste ? ' va' : ' no va'}</span></p>
                {d.aporta && <p className="opacity-70">Lleva: {d.aporta}</p>}
                {vistos[d.id] && (
                  <div className="mt-2 break-words rounded-xl bg-white/5 p-3">
                    <p>{vistos[d.id].mensaje}</p>
                    {vistos[d.id].cancion && <p className="flex items-center gap-2 font-bold"><Icono n="musica" />{vistos[d.id].cancion}</p>}
                    {vistos[d.id].enlace && <a href={vistos[d.id].enlace} target="_blank" rel="noreferrer" className="break-all underline">{vistos[d.id].enlace}</a>}
                  </div>
                )}
                <div className="mt-3 flex justify-between">
                  <button onClick={() => mostrar(d.id)} className="boton boton-ambar px-4 py-2">{vistos[d.id] ? 'Ocultar mensaje' : 'Ver mensaje'}</button>
                  <button onClick={() => borrar(d)} className="rounded-lg px-3 py-2 font-bold text-red-400 hover:text-red-300">Borrar</button>
                </div>
              </article>
            ))}
          </div>
          <aside className="papel-crema space-y-3 p-4 md:sticky md:top-6 md:max-h-[calc(100vh-3rem)] md:overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <h2 className="titulo flex items-center gap-2 text-xl"><Icono n="musica" />Playlist ({canciones.length})</h2>
              {canciones.length > 0 && <button type="button" onClick={copiarPlaylist} className="boton boton-ambar px-3 py-1 text-sm">Copiar</button>}
            </div>
            {canciones.length === 0 ? (
              <p className="text-sm opacity-60">Aún no hay canciones ni enlaces.</p>
            ) : (
              <ul className="space-y-2">
                {canciones.map((d) => (
                  <li key={d.id} className="border-t border-white/10 pt-2 first:border-t-0 first:pt-0">
                    <p className="font-bold break-words">{d.cancion?.trim() || 'Sin nombre'} <span className="text-sm font-normal opacity-60">· {d.nombre}</span></p>
                    {d.enlace?.trim() && <a href={d.enlace} target="_blank" rel="noreferrer" className="block break-all text-sm underline">{d.enlace}</a>}
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}
      {DEMO && <p className="text-center text-xs text-white/50">Modo demo: sin contraseña y con datos de este navegador.</p>}
    </main>
  )
}
