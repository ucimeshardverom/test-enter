import { useParams } from 'react-router'
import { Calendar, Clock, User, Play } from 'lucide-react'
import { mockWebinars } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import BadgePill from '../../components/ui/Badge'

export default function WebinarDetailPage() {
  const { webinarId } = useParams()
  const webinar = mockWebinars.find(w => w.id === webinarId)

  if (!webinar) return <div className="py-12 text-center text-text-secondary">Webinár nenájdený</div>

  const date = new Date(webinar.date)

  return (
    <div>
      <PageHeader title={webinar.title} backTo="/webinare" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 mb-4">
              {webinar.status === 'recorded' ? (
                <button className="flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-white shadow-lg hover:bg-purple-700">
                  <Play size={20} /> Prehrať záznam
                </button>
              ) : (
                <div className="text-center">
                  <p className="text-lg font-semibold text-purple-600">Nadchádzajúci webinár</p>
                  <p className="text-sm text-purple-400">Záznam bude dostupný po skončení</p>
                </div>
              )}
            </div>
            <p className="text-text-secondary">{webinar.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {webinar.tags.map(t => <BadgePill key={t}>{t}</BadgePill>)}
            </div>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <h3 className="mb-3 font-semibold text-text">Detaily</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-text-secondary">
                <User size={16} /> <span>{webinar.speaker}</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Calendar size={16} /> <span>{date.toLocaleDateString('sk-SK')}</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Clock size={16} /> <span>{webinar.duration}</span>
              </div>
            </div>
            {webinar.status === 'recorded' && (
              <Button className="mt-4 w-full">Získať certifikát</Button>
            )}
            {webinar.status === 'upcoming' && (
              <Button className="mt-4 w-full">Zaregistrovať sa</Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
