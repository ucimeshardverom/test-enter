import { useParams } from 'react-router'
import { Calendar, Clock, User } from 'lucide-react'
import { mockBlogs } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import BadgePill from '../../components/ui/Badge'

export default function BlogArticlePage() {
  const { articleId } = useParams()
  const post = mockBlogs.find(b => b.id === articleId)

  if (!post) return <div className="py-12 text-center text-text-secondary">Článok nenájdený</div>

  return (
    <div>
      <PageHeader title={post.title} backTo="/blog" />
      <div className="mx-auto max-w-3xl">
        <Card>
          <div className="flex items-center gap-4 mb-6 text-sm text-text-secondary">
            <span className="flex items-center gap-1"><User size={14} /> {post.authorName}</span>
            <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.publishedAt).toLocaleDateString('sk-SK')}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {post.readTimeMinutes} min čítania</span>
          </div>
          <div className="prose prose-sm max-w-none text-text-secondary leading-relaxed whitespace-pre-line">
            {post.content}
          </div>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
            {post.tags.map(t => <BadgePill key={t}>{t}</BadgePill>)}
          </div>
        </Card>
      </div>
    </div>
  )
}
