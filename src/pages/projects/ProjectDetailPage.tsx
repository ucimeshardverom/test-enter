import { useParams } from 'react-router'
import { Heart, Copy, User, Wrench } from 'lucide-react'
import { mockProjects } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import BadgePill from '../../components/ui/Badge'

const diffLabels = { easy: 'Jednoduchý', medium: 'Stredný', hard: 'Náročný' }

export default function ProjectDetailPage() {
  const { projectId } = useParams()
  const project = mockProjects.find(p => p.id === projectId)

  if (!project) return <div className="py-12 text-center text-text-secondary">Projekt nenájdený</div>

  return (
    <div>
      <PageHeader title={project.title} backTo="/projekty" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <p className="text-text-secondary">{project.description}</p>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <span className="flex items-center gap-1"><User size={14} /> {project.authorName}</span>
              <span className="flex items-center gap-1"><Heart size={14} /> {project.likes}</span>
              <span className="flex items-center gap-1"><Copy size={14} /> {project.replications} replikácií</span>
            </div>
          </Card>

          {/* Steps */}
          {project.steps.map(step => (
            <Card key={step.order}>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
                  {step.order}
                </div>
                <div>
                  <h3 className="font-semibold text-text">{step.title}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{step.content}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="mb-3 font-semibold text-text">Informácie</h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div>Obtiažnosť: <BadgePill>{diffLabels[project.difficulty]}</BadgePill></div>
              <div>Počet krokov: {project.steps.length}</div>
              <div>Pridané: {new Date(project.createdAt).toLocaleDateString('sk-SK')}</div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1">
              {project.tags.map(t => <BadgePill key={t}>{t}</BadgePill>)}
            </div>
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold text-text flex items-center gap-2"><Wrench size={16} /> Materiál</h3>
            <ul className="space-y-1 text-sm text-text-secondary">
              {project.materials.map(m => (
                <li key={m} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" /> {m}
                </li>
              ))}
            </ul>
          </Card>

          <Button className="w-full">Replikovať projekt</Button>
        </div>
      </div>
    </div>
  )
}
