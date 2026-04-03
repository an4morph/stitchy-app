import { createContext, useState, type ReactNode } from "react"

type AuthContextValue = {
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

const AUTH_KEY = "isAuthenticated"

const AuthContext = createContext<AuthContextValue | null>(null)

type AuthProviderProps = {
  children: ReactNode
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_KEY) === "true",
  )

  const login = () => {
    localStorage.setItem(AUTH_KEY, "true")
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext>
  )
}

export { AuthContext, AuthProvider }
export type { AuthContextValue }
