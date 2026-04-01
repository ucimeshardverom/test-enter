import type { AccessTier } from './access'

export interface ProjectStep {
  order: number
  title: string
  content: string
  imageUrl: string | null
}

export interface Project {
  id: string
  title: string
  description: string
  authorId: string
  authorName: string
  coverImageUrl: string
  steps: ProjectStep[]
  materials: string[]
  tags: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  likes: number
  replications: number
  accessTier: AccessTier
  createdAt: string
}
