import type { AccessTier } from './access'

export type ContestStatus = 'open' | 'closed' | 'judging' | 'finished'

export interface Contest {
  id: string
  title: string
  description: string
  deadline: string
  rules: string
  prizes: string[]
  status: ContestStatus
  accessTier: AccessTier
  programYearIds: string[]
  participantCount: number
}
