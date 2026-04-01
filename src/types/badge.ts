export type BadgeTier = 'bronze' | 'silver' | 'gold'
export type BadgeScope = 'teacher' | 'school'

export interface Badge {
  id: string
  name: string
  description: string
  iconEmoji: string
  tier: BadgeTier
  scope: BadgeScope
  earnMethod: 'auto' | 'manual'
}
