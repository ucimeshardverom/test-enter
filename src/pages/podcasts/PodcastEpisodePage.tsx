import { useParams } from 'react-router'
import { Calendar, Clock, Headphones, Play, Pause } from 'lucide-react'
import { useState } from 'react'
import { mockPodcasts } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import BadgePill from '../../components/ui/Badge'
import ProgressBar from '../../components/ui/ProgressBar'

export default function PodcastEpisodePage() {
  const { episodeId } = useParams()
  const episode = mockPodcasts.find(p => p.id === episodeId)
  const [playing, setPlaying] = useState(false)

  if (!episode) return <div className="py-12 text-center text-text-secondary">Epizóda nenájdená</div>

  return (
    <div>
      <PageHeader title={episode.title} backTo="/podcasty" />
      <div className="mx-auto max-w-3xl space-y-4">
        {/* Player */}
        <Card>
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-pink-50">
              <Headphones size={32} className="text-pink-400" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-text">{episode.title}</h2>
              <div className="mt-2">
                <ProgressBar percentage={playing ? 35 : 0} />
              </div>
              <div className="mt-2 flex items-center gap-4">
                <button
                  onClick={() => setPlaying(!playing)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dark"
                >
                  {playing ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <span className="text-xs text-text-muted">{playing ? '11:12' : '0:00'} / {episode.duration}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 font-semibold text-text">O epizóde</h3>
          <p className="text-sm text-text-secondary">{episode.description}</p>
          <div className="mt-4 flex items-center gap-4 text-sm text-text-muted">
            <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(episode.publishedAt).toLocaleDateString('sk-SK')}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {episode.duration}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {episode.tags.map(t => <BadgePill key={t}>{t}</BadgePill>)}
          </div>
        </Card>
      </div>
    </div>
  )
}
