export type UserRole = 'teacher_independent' | 'teacher_school' | 'coordinator' | 'admin'

export interface UserBadge {
  badgeId: string
  earnedAt: string
  awardedBy: 'auto' | 'manual'
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatarUrl: string
  role: UserRole
  schoolId: string | null
  registeredProgramYears: string[]
  badges: UserBadge[]
  createdAt: string
}
