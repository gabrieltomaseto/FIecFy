import { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('fiecfy_token')))
  useEffect(() => {
    if (!localStorage.getItem('fiecfy_token')) return undefined
    let active = true
    api.get('/auth/me')
      .then(({ data }) => { if (active) setUser(data.data || data) })
      .catch(() => localStorage.removeItem('fiecfy_token'))
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  async function login(credentials) { const { data } = await api.post('/auth/login', credentials); localStorage.setItem('fiecfy_token', data.token); setUser(data.user?.data || data.user); return data }
  async function register(credentials) { const { data } = await api.post('/auth/register', credentials); localStorage.setItem('fiecfy_token', data.token); setUser(data.user?.data || data.user); return data }
  async function logout() { try { await api.post('/auth/logout') } finally { localStorage.removeItem('fiecfy_token'); setUser(null) } }
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
