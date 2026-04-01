import { Link } from 'react-router'
import { Medal, Calendar, Users } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import ContentLockOverlay from './ContentLockOverlay'
import { useContentAccess } from '../../hooks/useContentAccess'
import type { Contest } from '../../types'

const statusLabels = {
  open: { label: 'Otvorená', variant: 'success' as const },
  closed: { label: 'Uzavretá', variant: 'default' as const },
  judging: { label: 'Hodnotenie', variant: 'warning' as const },
  finished: { label: 'Ukončená', variant: 'default' as const },
}

export default function ContestCard({ contest }: { contest: Contest }) {
  const { isLocked } = useContentAccess(contest.accessTier)
  const status = statusLabels[contest.status]

  return (
    <Link to={`/sutaze/${contest.id}`}>
      <Card hover className="relative overflow-hidden">
        {isLocked && <ContentLockOverlay />}
        <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-50">
          <Medal size={36} className="text-emerald-400" />
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-text line-clamp-2">{contest.title}</h3>
          <BadgePill variant={status.variant}>{status.label}</BadgePill>
        </div>
        <p className="mt-1 text-sm text-text-secondary line-clamp-2">{contest.description}</p>
        <div className="mt-3 flex items-center gap-3 text-xs text-text-muted">
          <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(contest.deadline).toLocaleDateString('sk-SK')}</span>
          <span className="flex items-center gap-1"><Users size={12} /> {contest.participantCount} účastníkov</span>
        </div>
      </Card>
    </Link>
  )
}
