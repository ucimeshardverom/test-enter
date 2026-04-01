import type { ReactNode } from 'react'
import { clsx } from 'clsx'

interface ContentGridProps {
  children: ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

export default function ContentGrid({ children, columns = 3, className }: ContentGridProps) {
  return (
    <div className={clsx(
      'grid gap-5',
      columns === 2 && 'grid-cols-1 md:grid-cols-2',
      columns === 3 && 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      columns === 4 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
      className,
    )}>
      {children}
    </div>
  )
}
