import { useState } from 'react'
import { mockCourses } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import ContentGrid from '../../components/shared/ContentGrid'
import CourseCard from '../../components/content/CourseCard'

const tabs = [
  { key: 'all', label: 'Všetky' },
  { key: 'school_only', label: 'Pre školy' },
  { key: 'free', label: 'Voľne prístupné' },
]

export default function CourseListPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = mockCourses.filter(c => {
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false
    if (filter === 'school_only' && c.accessTier !== 'school_only') return false
    if (filter === 'free' && c.accessTier !== 'all') return false
    return true
  })

  // Featured first
  const sorted = [...filtered].sort((a, b) => (a.importance === 'featured' ? -1 : 1) - (b.importance === 'featured' ? -1 : 1))

  return (
    <div>
      <PageHeader title="Kurzy" description="Online kurzy pre rozvoj vašich digitálnych zručností." />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať kurzy..." tabs={tabs} activeTab={filter} onTabChange={setFilter} />
      <ContentGrid>
        {sorted.map(c => <CourseCard key={c.id} course={c} />)}
      </ContentGrid>
      {sorted.length === 0 && <p className="py-8 text-center text-sm text-text-secondary">Žiadne kurzy nenájdené.</p>}
    </div>
  )
}
