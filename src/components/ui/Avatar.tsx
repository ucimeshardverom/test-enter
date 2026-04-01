import { clsx } from 'clsx'

interface AvatarProps {
  name: string
  imageUrl?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Avatar({ name, imageUrl, size = 'md', className }: AvatarProps) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
  }

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={clsx('rounded-full object-cover', sizeClasses[size], className)}
      />
    )
  }

  return (
    <div className={clsx(
      'flex items-center justify-center rounded-full bg-primary-light text-primary font-semibold',
      sizeClasses[size],
      className,
    )}>
      {initials}
    </div>
  )
}
