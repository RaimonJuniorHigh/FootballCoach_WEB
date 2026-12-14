import { createContext, useCallback, useContext, useState } from 'react'
import { api } from '../lib/api.js'

const AuthContext = createContext(null)

function loadUser() {
  try {
    return JSON.parse(sessionStorage.getItem('user')) ?? null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  const login = useCallback(async (email, password) => {
    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: { email, password },
        auth: false,
      })
      sessionStorage.setItem('token', data.token)
      sessionStorage.setItem('user', JSON.stringify(data.user))
      setUser(data.user)
      return true
    } catch {
      return false
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
  }, [])

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
