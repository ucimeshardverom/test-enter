import { clsx } from 'clsx'

interface ProgressBarProps {
  percentage: number
  size?: 'sm' | 'md'
  color?: string
  showLabel?: boolean
  className?: string
}

export default function ProgressBar({ percentage, size = 'md', color, showLabel = false, className }: ProgressBarProps) {
  const p = Math.min(100, Math.max(0, percentage))
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <div className={clsx(
        'flex-1 overflow-hidden rounded-full bg-surface-hover',
        size === 'sm' ? 'h-1.5' : 'h-2.5',
      )}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${p}%`,
            backgroundColor: color || 'var(--color-primary)',
          }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-text-secondary whitespace-nowrap">{p}%</span>
      )}
    </div>
  )
}
