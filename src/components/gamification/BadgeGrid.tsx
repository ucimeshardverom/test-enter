import BadgeDisplay from './BadgeDisplay'
import type { Badge, UserBadge } from '../../types'

interface BadgeGridProps {
  badges: Badge[]
  userBadges: UserBadge[]
}

export default function BadgeGrid({ badges, userBadges }: BadgeGridProps) {
  return (
    <div className="flex flex-wrap gap-5">
      {badges.map(badge => {
        const earned = userBadges.find(ub => ub.badgeId === badge.id)
        return (
          <BadgeDisplay
            key={badge.id}
            badge={badge}
            earned={!!earned}
            earnedAt={earned?.earnedAt}
          />
        )
      })}
    </div>
  )
}
