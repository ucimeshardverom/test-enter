import type { AccessTier } from './access'
import type { FormField } from './research'

export type GrantEligibility = 'individual' | 'school'

export interface Grant {
  id: string
  title: string
  description: string
  amount: string
  deadline: string
  eligibility: GrantEligibility
  status: 'open' | 'closed'
  accessTier: AccessTier
  applicationFields: FormField[]
}
