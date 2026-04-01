import { Link } from 'react-router'
import { Video, Calendar, Clock } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import type { Webinar } from '../../types'

const statusLabels = {
  upcoming: { label: 'Nadchádzajúci', variant: 'info' as const },
  live: { label: 'Naživo', variant: 'error' as const },
  recorded: { label: 'Záznam', variant: 'success' as const },
}

export default function WebinarCard({ webinar }: { webinar: Webinar }) {
  const status = statusLabels[webinar.status]
  const date = new Date(webinar.date)

  return (
    <Link to={`/webinare/${webinar.id}`}>
      <Card hover>
        {webinar.thumbnailUrl ? (
          <div className="mb-3 h-28 overflow-hidden rounded-lg bg-gradient-to-br from-purple-100 to-purple-50">
            <img src={webinar.thumbnailUrl} alt={webinar.title} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-purple-50">
            <Video size={36} className="text-purple-400" />
          </div>
        )}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-text line-clamp-2">{webinar.title}</h3>
          <BadgePill variant={status.variant}>{status.label}</BadgePill>
        </div>
        <p className="mt-1 text-sm text-text-secondary">{webinar.speaker}</p>
        <div className="mt-3 flex items-center gap-3 text-xs text-text-muted">
          <span className="flex items-center gap-1"><Calendar size={12} /> {date.toLocaleDateString('sk-SK')}</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {webinar.duration}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {webinar.tags.slice(0, 2).map(tag => (
            <BadgePill key={tag}>{tag}</BadgePill>
          ))}
        </div>
      </Card>
    </Link>
  )
}
