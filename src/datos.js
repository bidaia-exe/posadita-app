import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Sin llaves de Supabase la app corre en modo demo (solo en este navegador).
export const DEMO = !url || !key
const db = DEMO ? null : createClient(url, key)
const CLAVE = 'pinata-demo'

function leerDemo() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || [] } catch { return [] }
}

export async function guardarDulce(dulce) {
  if (DEMO) {
    localStorage.setItem(CLAVE, JSON.stringify([...leerDemo(), dulce]))
    return
  }
  const { error } = await db.from('dulces').insert(dulce)
  if (error) throw error
}

export async function contarDulces() {
  if (DEMO) return leerDemo().length
  const { data, error } = await db.rpc('contar_dulces')
  if (error) throw error
  return data
}

// En Supabase la base de datos devuelve vacío hasta que un admin la libera.
export async function estaLiberada() {
  if (DEMO) return new URLSearchParams(location.search).has('abrir') || localStorage.getItem(CLAVE + '-liberada') === '1'
  const { data, error } = await db.rpc('esta_liberada')
  if (error) throw error
  return data
}

export async function abrirPinata() {
  if (DEMO) return (await estaLiberada()) ? leerDemo() : []
  const { data, error } = await db.rpc('abrir_pinata')
  if (error) throw error
  return data
}

export async function proyectarPinata() {
  if (DEMO) return leerDemo()
  const { data, error } = await db.rpc('proyectar_pinata')
  if (error) throw error
  return data
}

export async function liberar(valor) {
  if (DEMO) return localStorage.setItem(CLAVE + '-liberada', valor ? '1' : '0')
  const { error } = await db.rpc('liberar', { valor })
  if (error) throw error
}

// --- Panel de organización ---
export async function entrar(email, password) {
  const { error } = await db.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function haySesion() {
  if (DEMO) return true
  return Boolean((await db.auth.getSession()).data.session)
}

export const salir = () => db?.auth.signOut()

export async function recuperarClave(email) {
  const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/admin` })
  if (error) throw error
}

export async function cambiarClave(password) {
  const { error } = await db.auth.updateUser({ password })
  if (error) throw error
}

export function alRecuperar(cb) {
  if (DEMO) return () => {}
  const { data } = db.auth.onAuthStateChange((evento) => {
    if (evento === 'PASSWORD_RECOVERY') cb()
  })
  return () => data.subscription.unsubscribe()
}

export async function listarDulces() {
  if (DEMO) return leerDemo().map((d, i) => ({ ...d, id: i })).reverse()
  const { data: admin, error: fallo } = await db.rpc('es_admin')
  if (fallo) throw fallo
  if (!admin) throw new Error('sin-permiso')
  const { data, error } = await db.from('dulces').select('id, creado, nombre, asiste, aporta, cancion, enlace').order('creado', { ascending: false })
  if (error) throw error
  return data
}

export async function verMensaje(id) {
  if (DEMO) return leerDemo()[id]
  const { data, error } = await db.rpc('ver_mensaje', { dulce: id })
  if (error) throw error
  return data[0]
}

export async function borrarDulce(id) {
  if (DEMO) {
    localStorage.setItem(CLAVE, JSON.stringify(leerDemo().filter((_, i) => i !== id)))
    return
  }
  const { error } = await db.from('dulces').delete().eq('id', id)
  if (error) throw error
}
