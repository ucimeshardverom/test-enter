import { Link } from 'react-router'
import { Clock, BookOpen, Star } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import ContentLockOverlay from './ContentLockOverlay'
import { useContentAccess } from '../../hooks/useContentAccess'
import type { Course } from '../../types'

export default function CourseCard({ course }: { course: Course }) {
  const { isLocked } = useContentAccess(course.accessTier)
  const completedModules = course.modules.filter(m => m.completed).length
  const progress = course.modules.length > 0 ? Math.round((completedModules / course.modules.length) * 100) : 0

  return (
    <Link to={`/kurzy/${course.id}`}>
      <Card hover className="relative overflow-hidden">
        {isLocked && <ContentLockOverlay />}
        {course.coverImageUrl ? (
          <div className="mb-3 h-32 overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
            <img src={course.coverImageUrl} alt={course.title} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
            <BookOpen size={40} className="text-primary/40" />
          </div>
        )}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-text line-clamp-2">{course.title}</h3>
          {course.importance === 'featured' && <Star size={16} className="shrink-0 fill-accent text-accent" />}
        </div>
        <p className="mt-1 text-sm text-text-secondary line-clamp-2">{course.description}</p>
        <div className="mt-3 flex items-center gap-3 text-xs text-text-muted">
          <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
          <span>{course.modules.length} modulov</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {course.tags.slice(0, 2).map(tag => (
            <BadgePill key={tag}>{tag}</BadgePill>
          ))}
          {course.accessTier === 'school_only' && <BadgePill variant="info">Pre školy</BadgePill>}
        </div>
        {progress > 0 && !isLocked && (
          <div className="mt-3">
            <ProgressBar percentage={progress} size="sm" showLabel />
          </div>
        )}
      </Card>
    </Link>
  )
}
