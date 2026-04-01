import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  backTo?: string
  action?: ReactNode
}

export default function PageHeader({ title, description, backTo, action }: PageHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        {backTo && (
          <button
            onClick={() => navigate(backTo)}
            className="mb-2 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text"
          >
            <ArrowLeft size={16} /> Späť
          </button>
        )}
        <h1 className="text-2xl font-bold text-text">{title}</h1>
        {description && <p className="mt-1 text-sm text-text-secondary">{description}</p>}
      </div>
      {action}
    </div>
  )
}
