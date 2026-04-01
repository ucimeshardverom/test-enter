import { Link } from 'react-router'
import { FileText, Clock } from 'lucide-react'
import Card from '../ui/Card'
import BadgePill from '../ui/Badge'
import type { BlogPost } from '../../types'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link to={`/blog/${post.id}`}>
      <Card hover>
        {post.coverImageUrl ? (
          <div className="mb-3 h-28 overflow-hidden rounded-lg bg-gradient-to-br from-blue-100 to-blue-50">
            <img src={post.coverImageUrl} alt={post.title} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-50">
            <FileText size={36} className="text-blue-400" />
          </div>
        )}
        <h3 className="font-semibold text-text line-clamp-2">{post.title}</h3>
        <p className="mt-1 text-sm text-text-secondary line-clamp-2">{post.excerpt}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
          <span>{post.authorName}</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {post.readTimeMinutes} min</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {post.tags.slice(0, 2).map(tag => (
            <BadgePill key={tag}>{tag}</BadgePill>
          ))}
        </div>
      </Card>
    </Link>
  )
}
