import { useParams } from 'react-router'
import { Clock, BookOpen, CheckCircle2, Circle, Play, FileText, HelpCircle } from 'lucide-react'
import { mockCourses } from '../../data'
import { useContentAccess } from '../../hooks/useContentAccess'
import { useAppState } from '../../context/AppStateContext'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import BadgePill from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

const moduleTypeIcons = { video: Play, text: FileText, quiz: HelpCircle }

export default function CourseDetailPage() {
  const { courseId } = useParams()
  const course = mockCourses.find(c => c.id === courseId)
  const { state, dispatch } = useAppState()

  if (!course) return <div className="py-12 text-center text-text-secondary">Kurz nenájdený</div>

  const { isLocked } = useContentAccess(course.accessTier)
  const completedCount = course.modules.filter(m => state.completedCourseModuleIds.has(m.id) || m.completed).length
  const progress = Math.round((completedCount / course.modules.length) * 100)

  if (isLocked) {
    return (
      <div>
        <PageHeader title={course.title} backTo="/kurzy" />
        <Card className="text-center py-12">
          <BookOpen size={48} className="mx-auto mb-4 text-text-muted" />
          <h2 className="text-xl font-bold text-text mb-2">Kurz je dostupný len pre registrované školy</h2>
          <p className="text-sm text-text-secondary mb-6">Zaregistrujte svoju školu a získajte prístup ku všetkým kurzom.</p>
          <UpgradePrompt variant="inline" />
        </Card>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title={course.title} description={course.description} backTo="/kurzy" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {/* Course header card */}
          <Card>
            <div className="flex h-40 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 mb-4">
              <BookOpen size={56} className="text-primary/30" />
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {course.tags.map(t => <BadgePill key={t}>{t}</BadgePill>)}
            </div>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
              <span>{course.modules.length} modulov</span>
            </div>
          </Card>

          {/* Modules */}
          <Card>
            <h3 className="mb-4 font-semibold text-text">Moduly kurzu</h3>
            <div className="space-y-2">
              {course.modules.map(mod => {
                const isCompleted = state.completedCourseModuleIds.has(mod.id) || mod.completed
                const Icon = moduleTypeIcons[mod.type]
                return (
                  <div key={mod.id} className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-surface-hover transition-colors">
                    <button onClick={() => !isCompleted && dispatch({ type: 'COMPLETE_MODULE', moduleId: mod.id })}>
                      {isCompleted
                        ? <CheckCircle2 size={20} className="text-success" />
                        : <Circle size={20} className="text-text-muted" />
                      }
                    </button>
                    <Icon size={16} className="text-text-muted shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-text">{mod.title}</p>
                      <p className="text-xs text-text-muted">{mod.durationMinutes} min</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div>
          <Card>
            <h3 className="mb-3 font-semibold text-text">Postup</h3>
            <ProgressBar percentage={progress} showLabel />
            <p className="mt-2 text-sm text-text-secondary">{completedCount} z {course.modules.length} modulov</p>
            <Button className="mt-4 w-full">{completedCount > 0 ? 'Pokračovať' : 'Začať kurz'}</Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
