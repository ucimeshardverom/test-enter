import { Link } from 'react-router'
import { Gift, Calendar } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import ContentLockOverlay from './ContentLockOverlay'
import { useContentAccess } from '../../hooks/useContentAccess'
import type { Grant } from '../../types'

export default function GrantCard({ grant }: { grant: Grant }) {
  const { isLocked } = useContentAccess(grant.accessTier)

  return (
    <Link to={grant.status === 'open' ? `/granty/${grant.id}/ziadost` : '#'}>
      <Card hover className="relative overflow-hidden">
        {isLocked && <ContentLockOverlay />}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-100 to-green-50">
            <Gift size={24} className="text-green-500" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-text line-clamp-1">{grant.title}</h3>
              <BadgePill variant={grant.status === 'open' ? 'success' : 'default'}>
                {grant.status === 'open' ? 'Otvorený' : 'Uzavretý'}
              </BadgePill>
            </div>
            <p className="mt-1 text-sm text-text-secondary line-clamp-2">{grant.description}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-text-muted">
              <span className="font-semibold text-success">{grant.amount}</span>
              <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(grant.deadline).toLocaleDateString('sk-SK')}</span>
              <BadgePill>{grant.eligibility === 'individual' ? 'Individuálny' : 'Pre školy'}</BadgePill>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
