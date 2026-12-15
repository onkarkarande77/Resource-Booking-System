const BASE = import.meta.env.VITE_API_BASE_URL ?? '/api'
export function setToken(token) { if (token) localStorage.setItem('rb_token', token); else localStorage.removeItem('rb_token') }
export function getToken() { return localStorage.getItem('rb_token') }
export async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await fetch(`${BASE}${path}`, { ...options, headers })
  if (response.status === 204) return null
  const raw = await response.text()
  let data = null
  try { data = raw ? JSON.parse(raw) : null } catch { data = raw }
  if (!response.ok) {
    const message = data?.message || data?.error || (typeof data === 'string' ? data : `Request failed (${response.status})`)
    throw new Error(message)
  }
  return data
}
export const qs = params => {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([k,v]) => { if (v !== '' && v !== null && v !== undefined) search.set(k, v) })
  const s = search.toString()
  return s ? `?${s}` : ''
}
