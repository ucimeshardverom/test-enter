import { useState } from 'react'
import { mockContests } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import ContentGrid from '../../components/shared/ContentGrid'
import ContestCard from '../../components/content/ContestCard'

export default function ContestListPage() {
  const [search, setSearch] = useState('')

  const filtered = mockContests.filter(c =>
    !search || c.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader title="Súťaže" description="Prihláste sa so žiakmi do súťaží a hackathonov." />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať súťaže..." />
      <ContentGrid>
        {filtered.map(c => <ContestCard key={c.id} contest={c} />)}
      </ContentGrid>
    </div>
  )
}
