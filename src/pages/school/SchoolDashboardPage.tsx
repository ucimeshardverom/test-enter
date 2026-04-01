import { Link } from 'react-router'
import { School, Users, Trophy, BookOpen, FolderOpen, ClipboardList, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppState } from '../../context/AppStateContext'
import { useQuests } from '../../hooks/useQuests'
import { mockSchools, mockBadges } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import BadgePill from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import ProgressBar from '../../components/ui/ProgressBar'
import QuestProgressRing from '../../components/gamification/QuestProgressRing'
import BadgeGrid from '../../components/gamification/BadgeGrid'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

// Mock activity feed from school teachers
const mockSchoolActivity = [
  {
    id: 'a1',
    teacherName: 'Peter Novák',
    action: 'prihlásil žiakov do súťaže',
    detail: 'ENTER MICRO:BIT 3D CUP 2026',
    icon: Trophy,
    color: 'text-amber-600 bg-amber-50',
    date: '2026-03-28',
  },
  {
    id: 'a2',
    teacherName: 'Mária Horváthová',
    action: 'dokončila kurz',
    detail: 'BBC micro:bit & MakeCode — Pokročilý',
    icon: BookOpen,
    color: 'text-blue-600 bg-blue-50',
    date: '2026-03-25',
  },
  {
    id: 'a3',
    teacherName: 'Peter Novák',
    action: 'zdieľal projekt',
    detail: 'Meteostanica s micro:bitom',
    icon: FolderOpen,
    color: 'text-emerald-600 bg-emerald-50',
    date: '2026-03-20',
  },
  {
    id: 'a4',
    teacherName: 'Anna Kráľová',
    action: 'vyplnila dotazník',
    detail: 'Vstupný dotazník — Program ENTER 2025/2026',
    icon: ClipboardList,
    color: 'text-purple-600 bg-purple-50',
    date: '2026-03-18',
  },
  {
    id: 'a5',
    teacherName: 'Mária Horváthová',
    action: 'sa zúčastnila webinára',
    detail: 'Bezpečný inteligentný domov s micro:bitom',
    icon: BookOpen,
    color: 'text-blue-600 bg-blue-50',
    date: '2026-03-15',
  },
  {
    id: 'a6',
    teacherName: 'Lukáš Veselý',
    action: 'dokončil kurz',
    detail: 'BBC micro:bit & MakeCode — Základný',
    icon: BookOpen,
    color: 'text-blue-600 bg-blue-50',
    date: '2026-03-10',
  },
  {
    id: 'a7',
    teacherName: 'Peter Novák',
    action: 'prihlásil žiakov do súťaže',
    detail: 'ENTER Programiáda',
    icon: Trophy,
    color: 'text-amber-600 bg-amber-50',
    date: '2026-03-05',
  },
]

// Mock teacher stats for the school
const mockTeacherStats = [
  { name: 'Peter Novák', role: 'Koordinátor', coursesCompleted: 3, badgesEarned: 6, questsDone: 5 },
  { name: 'Mária Horváthová', role: 'Učiteľ', coursesCompleted: 2, badgesEarned: 4, questsDone: 3 },
  { name: 'Anna Kráľová', role: 'Učiteľ', coursesCompleted: 1, badgesEarned: 2, questsDone: 2 },
  { name: 'Lukáš Veselý', role: 'Učiteľ', coursesCompleted: 1, badgesEarned: 1, questsDone: 1 },
]

export default function SchoolDashboardPage() {
  const { user } = useAuth()
  const { state } = useAppState()
  const schoolQuests = useQuests(state.selectedProgramYearId, 'school')
  const isIndependent = user.role === 'teacher_independent'

  if (isIndependent) {
    return (
      <div>
        <PageHeader title="Nástenka školy" description="Sledujte postup vašej školy v programe ENTER." />
        <UpgradePrompt />
        <Card className="mt-4 text-center py-8">
          <School size={48} className="mx-auto mb-4 text-text-muted" />
          <h2 className="text-lg font-bold text-text mb-2">Zatiaľ nemáte školu</h2>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            Zaregistrujte svoju školu do programu ENTER a uvidíte tu spoločný postup, aktivity kolegov a školské questy.
          </p>
        </Card>
      </div>
    )
  }

  const school = mockSchools.find(s => s.id === user.schoolId)
  const schoolBadges = mockBadges.filter(b => b.scope === 'school')

  return (
    <div>
      <PageHeader title="Nástenka školy" />

      {/* School header */}
      <Card className="mb-6 bg-gradient-to-r from-[#00a651] to-[#008c44] !border-none text-white">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <QuestProgressRing percentage={schoolQuests.overallProgress.percentage} size={100} />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold">{school?.name ?? 'Vaša škola'}</h2>
            <p className="mt-1 text-green-100">
              {schoolQuests.overallProgress.completed} z {schoolQuests.overallProgress.total} školských mini-questov splnených
            </p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-green-100 justify-center sm:justify-start">
              <span className="flex items-center gap-1"><Users size={14} /> {mockTeacherStats.length} učiteľov</span>
              <span className="flex items-center gap-1"><Trophy size={14} /> {schoolQuests.bigQuests.length} questov</span>
            </div>
          </div>
          <Link to="/questy" className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium hover:bg-white/30">
            Questy školy <ArrowRight size={14} />
          </Link>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column — activity + teachers */}
        <div className="space-y-6 lg:col-span-2">
          {/* School quest progress summary */}
          <Card>
            <h3 className="mb-4 font-semibold text-text">Postup v školských questoch</h3>
            <div className="space-y-3">
              {schoolQuests.bigQuests.map(q => {
                const progress = schoolQuests.getQuestProgress(q.id)
                return (
                  <div key={q.id} className="flex items-center gap-3">
                    <span className="text-2xl">{q.iconEmoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-text">{q.title}</span>
                        <span className="text-xs text-text-muted">{progress.completed}/{progress.total}</span>
                      </div>
                      <ProgressBar percentage={progress.percentage} size="sm" color="#00a651" />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Activity feed */}
          <Card>
            <h3 className="mb-4 font-semibold text-text">Aktivita kolegov</h3>
            <div className="space-y-1">
              {mockSchoolActivity.map(activity => (
                <div key={activity.id} className="flex items-start gap-3 rounded-lg p-3 hover:bg-surface-hover transition-colors">
                  <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${activity.color}`}>
                    <activity.icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-text">
                      <span className="font-semibold">{activity.teacherName}</span>{' '}
                      <span className="text-text-secondary">{activity.action}</span>
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">{activity.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs text-text-muted">
                    {new Date(activity.date).toLocaleDateString('sk-SK', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column — teacher stats + badges */}
        <div className="space-y-6">
          {/* Teacher leaderboard */}
          <Card>
            <h3 className="mb-4 font-semibold text-text">Učitelia</h3>
            <div className="space-y-3">
              {mockTeacherStats.map((t, i) => (
                <div key={t.name} className="flex items-center gap-3">
                  <Avatar name={t.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-text truncate">{t.name}</span>
                      {t.role === 'Koordinátor' && <BadgePill variant="info">K</BadgePill>}
                    </div>
                    <div className="flex gap-3 mt-0.5 text-xs text-text-muted">
                      <span>{t.coursesCompleted} kurzy</span>
                      <span>{t.badgesEarned} odznakov</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-primary">{t.questsDone}</span>
                    <p className="text-xs text-text-muted">questov</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* School badges */}
          <Card>
            <h3 className="mb-4 font-semibold text-text">Odznaky školy</h3>
            <BadgeGrid badges={schoolBadges} userBadges={user.badges} />
          </Card>
        </div>
      </div>
    </div>
  )
}
