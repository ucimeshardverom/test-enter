import { clsx } from 'clsx'
import type { Badge } from '../../types'

interface BadgeDisplayProps {
  badge: Badge
  earned: boolean
  earnedAt?: string
  size?: 'sm' | 'md' | 'lg'
}

const tierColors = {
  bronze: 'from-amber-600 to-amber-800',
  silver: 'from-gray-400 to-gray-600',
  gold: 'from-yellow-400 to-yellow-600',
}

export default function BadgeDisplay({ badge, earned, earnedAt, size = 'md' }: BadgeDisplayProps) {
  const sizeClasses = {
    sm: 'h-12 w-12 text-lg',
    md: 'h-16 w-16 text-2xl',
    lg: 'h-20 w-20 text-3xl',
  }

  return (
    <div className="group relative flex flex-col items-center gap-1">
      <div className={clsx(
        'flex items-center justify-center rounded-2xl transition-transform group-hover:scale-110',
        sizeClasses[size],
        earned
          ? `bg-gradient-to-br ${tierColors[badge.tier]} shadow-md`
          : 'bg-surface-hover text-text-muted grayscale',
      )}>
        <span className={earned ? '' : 'opacity-40'}>{badge.iconEmoji}</span>
      </div>
      <span className={clsx(
        'max-w-[80px] text-center text-xs font-medium line-clamp-2',
        earned ? 'text-text' : 'text-text-muted',
      )}>
        {badge.name}
      </span>
      {/* Tooltip */}
      <div className="pointer-events-none absolute bottom-full mb-2 w-48 rounded-lg bg-secondary p-3 text-center opacity-0 shadow-xl transition-opacity group-hover:opacity-100 z-20">
        <p className="text-xs font-medium text-white">{badge.name}</p>
        <p className="mt-1 text-xs text-gray-300">{badge.description}</p>
        {earned && earnedAt && (
          <p className="mt-1 text-xs text-gray-400">Získané: {new Date(earnedAt).toLocaleDateString('sk-SK')}</p>
        )}
        {!earned && <p className="mt-1 text-xs text-gray-400">Zatiaľ nezískané</p>}
      </div>
    </div>
  )
}
