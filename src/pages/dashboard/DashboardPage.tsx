import { Link } from 'react-router'
import { BookOpen, Video, FolderOpen, Trophy, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppState } from '../../context/AppStateContext'
import { useQuests } from '../../hooks/useQuests'
import { mockCourses, mockWebinars, mockContests, mockBadges } from '../../data'
import Card from '../../components/ui/Card'
import QuestProgressRing from '../../components/gamification/QuestProgressRing'
import QuestCard from '../../components/gamification/QuestCard'
import BadgeGrid from '../../components/gamification/BadgeGrid'
import CourseCard from '../../components/content/CourseCard'
import WebinarCard from '../../components/content/WebinarCard'
import UpgradePrompt from '../../components/shared/UpgradePrompt'
import ContentGrid from '../../components/shared/ContentGrid'

export default function DashboardPage() {
  const { user } = useAuth()
  const { state } = useAppState()
  const { bigQuests, overallProgress } = useQuests(state.selectedProgramYearId)
  const isIndependent = user.role === 'teacher_independent'

  const upcomingWebinars = mockWebinars.filter(w => w.status === 'upcoming').slice(0, 3)
  const recentCourses = mockCourses.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Hero section */}
      <Card className="bg-gradient-to-r from-[#00a651] to-[#008c44] !border-none text-white">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <QuestProgressRing percentage={overallProgress.percentage} />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold">Ahoj, {user.firstName}!</h1>
            <p className="mt-1 text-blue-100">
              Program ENTER 2025/2026 — {overallProgress.completed} z {overallProgress.total} mini-questov splnených
            </p>
            <div className="mt-4 flex flex-wrap gap-3 justify-center sm:justify-start">
              <Link to="/questy" className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium hover:bg-white/30">
                Zobraziť questy <ArrowRight size={14} />
              </Link>
              <Link to="/profil" className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20">
                Moje odznaky
              </Link>
            </div>
          </div>
        </div>
      </Card>

      {/* Upgrade prompt for independent teachers */}
      {isIndependent && <UpgradePrompt />}

      {/* Upcoming webinars */}
      {upcomingWebinars.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">Nadchádzajúce webináre</h2>
            <Link to="/webinare" className="text-sm font-medium text-primary hover:underline">Všetky webináre</Link>
          </div>
          <ContentGrid>
            {upcomingWebinars.map(w => (
              <WebinarCard key={w.id} webinar={w} />
            ))}
          </ContentGrid>
        </div>
      )}

      {/* Courses */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-text">Kurzy</h2>
          <Link to="/kurzy" className="text-sm font-medium text-primary hover:underline">Všetky kurzy</Link>
        </div>
        <ContentGrid>
          {recentCourses.map(c => (
            <CourseCard key={c.id} course={c} />
          ))}
        </ContentGrid>
      </div>

      {/* Quest progress */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-text">Moje questy</h2>
          <Link to="/questy" className="text-sm font-medium text-primary hover:underline">Zobraziť všetky</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {bigQuests.map(q => (
            <QuestCard key={q.id} quest={q} />
          ))}
        </div>
      </div>

      {/* Badges */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-text">Moje odznaky</h3>
          <Link to="/profil" className="text-sm font-medium text-primary hover:underline">Všetky odznaky</Link>
        </div>
        <BadgeGrid badges={mockBadges} userBadges={user.badges} />
      </Card>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: '/kurzy', icon: BookOpen, label: 'Prehliadnuť kurzy', color: 'bg-blue-50 text-blue-600' },
          { to: '/webinare', icon: Video, label: 'Webináre', color: 'bg-purple-50 text-purple-600' },
          { to: '/projekty', icon: FolderOpen, label: 'Projekty', color: 'bg-amber-50 text-amber-600' },
          { to: '/sutaze', icon: Trophy, label: 'Súťaže', color: 'bg-emerald-50 text-emerald-600' },
        ].map(a => (
          <Link key={a.to} to={a.to}>
            <Card hover className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${a.color}`}>
                <a.icon size={20} />
              </div>
              <span className="font-medium text-text">{a.label}</span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
