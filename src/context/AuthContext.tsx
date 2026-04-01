import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User, UserRole } from '../types'
import { mockUsers } from '../data'

interface AuthContextType {
  user: User
  isLoggedIn: boolean
  login: (role: UserRole) => void
  logout: () => void
  switchRole: (role: UserRole) => void
}

const roleToUserKey: Record<string, string> = {
  teacher_independent: 'teacher_independent',
  teacher_school: 'teacher_school',
  coordinator: 'coordinator',
  admin: 'coordinator',
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<string>('teacher_independent')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const user = mockUsers[roleToUserKey[currentRole]] ?? mockUsers.teacher_independent

  const login = (role: UserRole) => {
    setCurrentRole(role)
    setIsLoggedIn(true)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setCurrentRole('teacher_independent')
  }

  const switchRole = (role: UserRole) => {
    setCurrentRole(role)
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
