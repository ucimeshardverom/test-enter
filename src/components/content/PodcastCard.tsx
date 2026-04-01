import { Link } from 'react-router'
import { Headphones, Clock } from 'lucide-react'
import Card from '../ui/Card'
import type { PodcastEpisode } from '../../types'

export default function PodcastCard({ episode }: { episode: PodcastEpisode }) {
  return (
    <Link to={`/podcasty/${episode.id}`}>
      <Card hover>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-100 to-pink-50">
            <Headphones size={28} className="text-pink-400" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-text line-clamp-1">{episode.title}</h3>
            <p className="mt-1 text-sm text-text-secondary line-clamp-1">{episode.description}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-text-muted">
              <span className="flex items-center gap-1"><Clock size={12} /> {episode.duration}</span>
              <span>{new Date(episode.publishedAt).toLocaleDateString('sk-SK')}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
