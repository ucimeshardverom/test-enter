import { Link } from 'react-router'
import { Heart, Copy, FolderOpen } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import ContentLockOverlay from './ContentLockOverlay'
import { useContentAccess } from '../../hooks/useContentAccess'
import type { Project } from '../../types'

const difficultyLabels = {
  easy: { label: 'Jednoduchý', variant: 'success' as const },
  medium: { label: 'Stredný', variant: 'warning' as const },
  hard: { label: 'Náročný', variant: 'error' as const },
}

export default function ProjectCard({ project }: { project: Project }) {
  const { isLocked } = useContentAccess(project.accessTier)
  const diff = difficultyLabels[project.difficulty]

  return (
    <Link to={`/projekty/${project.id}`}>
      <Card hover className="relative overflow-hidden">
        {isLocked && <ContentLockOverlay />}
        {project.coverImageUrl ? (
          <div className="mb-3 h-32 overflow-hidden rounded-lg bg-gradient-to-br from-amber-100 to-amber-50">
            <img src={project.coverImageUrl} alt={project.title} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-amber-50">
            <FolderOpen size={36} className="text-amber-400" />
          </div>
        )}
        <h3 className="font-semibold text-text line-clamp-2">{project.title}</h3>
        <p className="mt-1 text-sm text-text-secondary line-clamp-2">{project.description}</p>
        <p className="mt-2 text-xs text-text-muted">{project.authorName}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span className="flex items-center gap-1"><Heart size={12} /> {project.likes}</span>
            <span className="flex items-center gap-1"><Copy size={12} /> {project.replications}</span>
          </div>
          <BadgePill variant={diff.variant}>{diff.label}</BadgePill>
        </div>
      </Card>
    </Link>
  )
}
