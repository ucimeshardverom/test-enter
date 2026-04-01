import { useParams } from 'react-router'
import { Calendar, Users, Trophy } from 'lucide-react'
import { mockContests } from '../../data'
import { useContentAccess } from '../../hooks/useContentAccess'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import BadgePill from '../../components/ui/Badge'
import Input from '../../components/ui/Input'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

const statusLabels = {
  open: { label: 'Otvorená', variant: 'success' as const },
  closed: { label: 'Uzavretá', variant: 'default' as const },
  judging: { label: 'Hodnotenie', variant: 'warning' as const },
  finished: { label: 'Ukončená', variant: 'default' as const },
}

export default function ContestDetailPage() {
  const { contestId } = useParams()
  const contest = mockContests.find(c => c.id === contestId)

  if (!contest) return <div className="py-12 text-center text-text-secondary">Súťaž nenájdená</div>

  const { isLocked } = useContentAccess(contest.accessTier)
  const status = statusLabels[contest.status]

  return (
    <div>
      <PageHeader title={contest.title} backTo="/sutaze" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <BadgePill variant={status.variant}>{status.label}</BadgePill>
              {contest.accessTier === 'school_only' && <BadgePill variant="info">Pre školy</BadgePill>}
            </div>
            <p className="text-text-secondary">{contest.description}</p>
            <h3 className="mt-4 font-semibold text-text">Pravidlá</h3>
            <p className="mt-1 text-sm text-text-secondary">{contest.rules}</p>
          </Card>

          {/* Sign up form */}
          {contest.status === 'open' && !isLocked && (
            <Card>
              <h3 className="mb-4 font-semibold text-text">Prihlásiť sa do súťaže</h3>
              <div className="space-y-3">
                <Input label="Meno žiaka" placeholder="Ján Malý" required />
                <Input label="Trieda" placeholder="8.A" required />
                <Input label="Názov projektu" placeholder="Názov vášho projektu" required />
                <Button>Odoslať prihlášku</Button>
              </div>
            </Card>
          )}

          {isLocked && <UpgradePrompt variant="card" />}
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="mb-3 font-semibold text-text">Detaily</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-text-secondary">
                <Calendar size={16} /> Uzávierka: {new Date(contest.deadline).toLocaleDateString('sk-SK')}
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Users size={16} /> {contest.participantCount} účastníkov
              </div>
            </div>
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold text-text flex items-center gap-2"><Trophy size={16} /> Ceny</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              {contest.prizes.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-accent">{'🥇🥈🥉'[i] ?? '🎁'}</span> {p}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
