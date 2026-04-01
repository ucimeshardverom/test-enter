import { useState } from 'react'
import { mockPodcasts } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import PodcastCard from '../../components/content/PodcastCard'

export default function PodcastListPage() {
  const [search, setSearch] = useState('')

  const filtered = mockPodcasts.filter(p =>
    !search || p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader title="Podcasty" description="Počúvajte rozhovory s učiteľmi a odborníkmi o digitálnom vzdelávaní." />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať epizódy..." />
      <div className="space-y-3">
        {filtered.map(p => <PodcastCard key={p.id} episode={p} />)}
      </div>
    </div>
  )
}
