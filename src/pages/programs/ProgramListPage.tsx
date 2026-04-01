import { Link } from 'react-router'
import { mockPrograms } from '../../data'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/shared/PageHeader'
import ContentGrid from '../../components/shared/ContentGrid'
import { Users, Calendar } from 'lucide-react'

export default function ProgramListPage() {
  return (
    <div>
      <PageHeader title="Vzdelávacie programy" description="Vyberte si program a zapojte sa do vzdelávacích aktivít." />
      <ContentGrid columns={2}>
        {mockPrograms.map(program => (
          <Link key={program.id} to={`/programy/${program.id}`}>
            <Card hover className="overflow-hidden">
              <div className="mb-4 flex h-24 items-center justify-center rounded-lg" style={{ backgroundColor: program.color + '15' }}>
                <span className="text-4xl font-bold" style={{ color: program.color }}>{program.name[0]}</span>
              </div>
              <h3 className="text-lg font-bold text-text">{program.name}</h3>
              <p className="mt-1 text-sm text-text-secondary line-clamp-2">{program.description}</p>
              <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1"><Calendar size={12} /> {program.years.filter(y => y.isActive).length} aktívny ročník</span>
                <span className="flex items-center gap-1"><Users size={12} /> {Math.floor(Math.random() * 300 + 100)} učiteľov</span>
              </div>
            </Card>
          </Link>
        ))}
      </ContentGrid>
    </div>
  )
}
