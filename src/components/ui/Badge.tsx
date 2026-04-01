import { clsx } from 'clsx'

interface BadgePillProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  className?: string
}

export default function BadgePill({ children, variant = 'default', className }: BadgePillProps) {
  return (
    <span className={clsx(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
      {
        'bg-surface-hover text-text-secondary': variant === 'default',
        'bg-success-light text-success': variant === 'success',
        'bg-warning-light text-warning': variant === 'warning',
        'bg-error-light text-error': variant === 'error',
        'bg-primary-light text-primary': variant === 'info',
      },
      className,
    )}>
      {children}
    </span>
  )
}
