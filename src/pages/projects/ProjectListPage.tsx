import { useState } from 'react'
import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { mockProjects } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import ContentGrid from '../../components/shared/ContentGrid'
import ProjectCard from '../../components/content/ProjectCard'
import Button from '../../components/ui/Button'

export default function ProjectListPage() {
  const [search, setSearch] = useState('')

  const filtered = mockProjects.filter(p =>
    !search || p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader
        title="Projekty"
        description="Inšpirujte sa projektmi od kolegov alebo zdieľajte vlastný. Krok za krokom, ako na Instructables."
        action={
          <Link to="/projekty/novy">
            <Button><Plus size={16} /> Pridať projekt</Button>
          </Link>
        }
      />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať projekty..." />
      <ContentGrid>
        {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
      </ContentGrid>
    </div>
  )
}
