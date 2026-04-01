import { useState } from 'react'
import { mockWebinars } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import ContentGrid from '../../components/shared/ContentGrid'
import WebinarCard from '../../components/content/WebinarCard'

const tabs = [
  { key: 'all', label: 'Všetky' },
  { key: 'upcoming', label: 'Nadchádzajúce' },
  { key: 'recorded', label: 'Záznamy' },
]

export default function WebinarListPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = mockWebinars.filter(w => {
    if (search && !w.title.toLowerCase().includes(search.toLowerCase())) return false
    if (filter === 'upcoming' && w.status !== 'upcoming') return false
    if (filter === 'recorded' && w.status !== 'recorded') return false
    return true
  })

  return (
    <div>
      <PageHeader title="Webináre" description="Živé aj zaznamenané webináre od odborníkov z praxe. Prístupné všetkým registrovaným učiteľom." />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať webináre..." tabs={tabs} activeTab={filter} onTabChange={setFilter} />
      <ContentGrid>
        {filtered.map(w => <WebinarCard key={w.id} webinar={w} />)}
      </ContentGrid>
    </div>
  )
}
