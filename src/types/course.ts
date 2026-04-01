import type { AccessTier } from './access'

export interface CourseModule {
  id: string
  title: string
  type: 'video' | 'text' | 'quiz'
  durationMinutes: number
  completed: boolean
}

export interface Course {
  id: string
  title: string
  description: string
  coverImageUrl: string
  duration: string
  modules: CourseModule[]
  programYearIds: string[]
  accessTier: AccessTier
  tags: string[]
  importance: 'standard' | 'featured'
}
