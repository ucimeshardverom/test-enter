import { useParams } from 'react-router'
import { useState } from 'react'
import { mockPrograms, mockCourses, mockQuests } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Tabs from '../../components/ui/Tabs'
import QuestCard from '../../components/gamification/QuestCard'
import CourseCard from '../../components/content/CourseCard'
import ContentGrid from '../../components/shared/ContentGrid'

export default function ProgramDetailPage() {
  const { programId } = useParams()
  const program = mockPrograms.find(p => p.id === programId)
  const [tab, setTab] = useState('questy')

  if (!program) return <div className="py-12 text-center text-text-secondary">Program nenájdený</div>

  const activeYear = program.years.find(y => y.isActive)
  const yearQuests = activeYear ? mockQuests.filter(q => q.programYearId === activeYear.id && q.type === 'big') : []
  const yearCourses = activeYear ? mockCourses.filter(c => c.programYearIds.includes(activeYear.id)) : []

  return (
    <div>
      <PageHeader title={program.name} description={program.description} backTo="/programy" />

      <Card className="mb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl text-2xl font-bold text-white" style={{ backgroundColor: program.color }}>
            {program.name[0]}
          </div>
          <div>
            <div className="text-sm text-text-secondary">Aktívny ročník</div>
            <div className="text-lg font-bold text-text">{activeYear?.label ?? 'Žiadny'}</div>
          </div>
        </div>
      </Card>

      <Tabs
        tabs={[
          { key: 'questy', label: 'Questy' },
          { key: 'kurzy', label: 'Kurzy' },
        ]}
        activeTab={tab}
        onChange={setTab}
      />

      <div className="mt-6">
        {tab === 'questy' && (
          <div className="space-y-4">
            {yearQuests.map(q => <QuestCard key={q.id} quest={q} />)}
            {yearQuests.length === 0 && <p className="text-sm text-text-secondary">Žiadne questy pre tento ročník.</p>}
          </div>
        )}
        {tab === 'kurzy' && (
          <ContentGrid>
            {yearCourses.map(c => <CourseCard key={c.id} course={c} />)}
          </ContentGrid>
        )}
      </div>
    </div>
  )
}
