import { clsx } from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
  padding?: boolean
}

export default function Card({ children, hover = false, padding = true, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-xl border border-border bg-surface',
        hover && 'transition-shadow hover:shadow-md cursor-pointer',
        padding && 'p-5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
