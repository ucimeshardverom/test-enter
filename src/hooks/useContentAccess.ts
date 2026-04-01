import { useAuth } from '../context/AuthContext'
import type { AccessTier } from '../types'

export function useContentAccess(accessTier: AccessTier) {
  const { user } = useAuth()

  if (accessTier === 'all') {
    return { isLocked: false, lockReason: null }
  }

  const hasSchoolAccess = user.role === 'teacher_school' || user.role === 'coordinator' || user.role === 'admin'

  if (hasSchoolAccess) {
    return { isLocked: false, lockReason: null }
  }

  return {
    isLocked: true,
    lockReason: 'Tento obsah je dostupný len pre učiteľov z registrovaných škôl. Zaregistrujte svoju školu a získajte plný prístup.',
  }
}
