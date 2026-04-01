import { useState } from 'react'
import { mockBlogs } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import FilterBar from '../../components/shared/FilterBar'
import ContentGrid from '../../components/shared/ContentGrid'
import BlogCard from '../../components/content/BlogCard'

export default function BlogListPage() {
  const [search, setSearch] = useState('')

  const filtered = mockBlogs.filter(b =>
    !search || b.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader title="Blog" description="Články, skúsenosti a tipy od učiteľov a odborníkov." />
      <FilterBar searchValue={search} onSearchChange={setSearch} placeholder="Hľadať články..." />
      <ContentGrid>
        {filtered.map(b => <BlogCard key={b.id} post={b} />)}
      </ContentGrid>
    </div>
  )
}
