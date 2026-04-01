import { useState } from 'react'
import { mockGrants } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import GrantCard from '../../components/content/GrantCard'
import Tabs from '../../components/ui/Tabs'

const tabs = [
  { key: 'all', label: 'Všetky' },
  { key: 'individual', label: 'Individuálne' },
  { key: 'school', label: 'Pre školy' },
]

export default function GrantListPage() {
  const [filter, setFilter] = useState('all')

  const filtered = mockGrants.filter(g => {
    if (filter === 'individual' && g.eligibility !== 'individual') return false
    if (filter === 'school' && g.eligibility !== 'school') return false
    return true
  })

  return (
    <div>
      <PageHeader title="Granty" description="Získajte finančnú podporu na vybavenie, konferencie alebo inovatívne projekty." />
      <div className="mb-6">
        <Tabs tabs={tabs} activeTab={filter} onChange={setFilter} />
      </div>
      <div className="space-y-3">
        {filtered.map(g => <GrantCard key={g.id} grant={g} />)}
      </div>
    </div>
  )
}
