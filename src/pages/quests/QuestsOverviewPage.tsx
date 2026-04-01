import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useAppState } from '../../context/AppStateContext'
import { useAuth } from '../../context/AuthContext'
import { useQuests } from '../../hooks/useQuests'
import { mockBadges } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import QuestCard from '../../components/gamification/QuestCard'
import QuestProgressRing from '../../components/gamification/QuestProgressRing'
import BadgeGrid from '../../components/gamification/BadgeGrid'
import Card from '../../components/ui/Card'
import Tabs from '../../components/ui/Tabs'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

const tabs = [
  { key: 'teacher', label: 'Moje questy' },
  { key: 'school', label: 'Questy školy' },
]

export default function QuestsOverviewPage() {
  const { user } = useAuth()
  const { state } = useAppState()
  const [activeTab, setActiveTab] = useState('teacher')

  const teacherQuests = useQuests(state.selectedProgramYearId, 'teacher')
  const schoolQuests = useQuests(state.selectedProgramYearId, 'school')
  const current = activeTab === 'teacher' ? teacherQuests : schoolQuests
  const currentBadges = mockBadges.filter(b => b.scope === activeTab)

  const isIndependent = user.role === 'teacher_independent'
  const showSchoolLock = activeTab === 'school' && isIndependent

  return (
    <div>
      <PageHeader title="Questy" description="Plňte úlohy, získavajte odznaky a sledujte svoj postup v programe." />

      <div className="mb-6">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {showSchoolLock ? (
        <Card className="py-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-locked-bg">
            <Lock size={28} className="text-locked" />
          </div>
          <h2 className="text-xl font-bold text-text mb-2">Questy školy</h2>
          <p className="text-sm text-text-secondary max-w-md mx-auto mb-6">
            Školské questy sú dostupné len pre učiteľov z registrovaných škôl. Zaregistrujte svoju školu a sledujte spoločný postup.
          </p>
          <UpgradePrompt variant="inline" />
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main quest list */}
          <div className="space-y-4 lg:col-span-2">
            {/* Overall progress */}
            <Card className="flex items-center gap-6">
              <QuestProgressRing percentage={current.overallProgress.percentage} size={100} />
              <div>
                <h2 className="text-lg font-bold text-text">
                  {activeTab === 'teacher' ? 'Môj postup' : 'Postup školy'}
                </h2>
                <p className="text-sm text-text-secondary">
                  {current.overallProgress.completed} z {current.overallProgress.total} mini-questov splnených
                </p>
                <p className="mt-1 text-xs text-text-muted">Ročník 2025/2026</p>
              </div>
            </Card>

            {current.bigQuests.map(q => (
              <QuestCard key={q.id} quest={q} />
            ))}

            {current.bigQuests.length === 0 && (
              <Card className="py-8 text-center">
                <p className="text-sm text-text-secondary">Žiadne questy pre tento ročník.</p>
              </Card>
            )}
          </div>

          {/* Sidebar — badges */}
          <div>
            <Card>
              <h3 className="mb-4 font-semibold text-text">
                {activeTab === 'teacher' ? 'Moje odznaky' : 'Odznaky školy'}
              </h3>
              <BadgeGrid badges={currentBadges} userBadges={user.badges} />
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
