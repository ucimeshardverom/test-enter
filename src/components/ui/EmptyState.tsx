interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 text-text-muted">{icon}</div>
      <h3 className="mb-1 text-lg font-medium text-text">{title}</h3>
      {description && <p className="mb-4 max-w-sm text-sm text-text-secondary">{description}</p>}
      {action}
    </div>
  )
}
