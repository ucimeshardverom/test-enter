import { Link } from 'react-router'
import { School, Mail, MapPin, Users, UserPlus, Send } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockSchools } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import BadgePill from '../../components/ui/Badge'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

const mockInvites = [
  { email: 'anna.kralova@zsbrezno.sk', status: 'accepted' },
  { email: 'lukas.vesely@zsbrezno.sk', status: 'pending' },
]

export default function MySchoolPage() {
  const { user } = useAuth()

  // Independent teacher — show upgrade prompt
  if (user.role === 'teacher_independent') {
    return (
      <div>
        <PageHeader title="Moja škola" description="Zaregistrujte svoju školu a získajte plný prístup ku všetkým zdrojom programu." />
        <UpgradePrompt variant="banner" />
        <Card className="mt-4">
          <h3 className="mb-2 font-semibold text-text">Prečo registrovať školu?</h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-center gap-2">✅ Plný prístup ku všetkým kurzom</li>
            <li className="flex items-center gap-2">✅ Možnosť prihlásiť žiakov do súťaží</li>
            <li className="flex items-center gap-2">✅ Granty na vybavenie školy</li>
            <li className="flex items-center gap-2">✅ Odznaky a certifikáty pre školu</li>
            <li className="flex items-center gap-2">✅ Koordinátor môže pozývať ďalších učiteľov</li>
          </ul>
          <Link to="/moja-skola/registracia">
            <Button className="mt-4">Zaregistrovať školu</Button>
          </Link>
        </Card>

        <Card className="mt-4">
          <h3 className="mb-2 font-semibold text-text">Vaša škola je už registrovaná?</h3>
          <p className="text-sm text-text-secondary">
            Kontaktujte koordinátora vašej školy, aby vás pozval do programu. Zoznam registrovaných škôl:
          </p>
          <div className="mt-3 space-y-2">
            {mockSchools.filter(s => s.status === 'approved').map(s => (
              <div key={s.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium text-text">{s.name}</p>
                  <p className="text-xs text-text-secondary">{s.city}</p>
                </div>
                <p className="text-xs text-text-muted">Koordinátor dostupný na škole</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  // School teacher or coordinator
  const school = mockSchools.find(s => s.id === user.schoolId)
  if (!school) return <div className="py-12 text-center text-text-secondary">Škola nenájdená</div>

  return (
    <div>
      <PageHeader title="Moja škola" />

      {/* School info */}
      <Card className="mb-4">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light">
            <School size={28} className="text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-text">{school.name}</h2>
              <BadgePill variant={school.status === 'approved' ? 'success' : 'warning'}>
                {school.status === 'approved' ? 'Schválená' : 'Čaká na schválenie'}
              </BadgePill>
            </div>
            <div className="mt-2 space-y-1 text-sm text-text-secondary">
              <p className="flex items-center gap-2"><MapPin size={14} /> {school.address}</p>
              <p className="flex items-center gap-2"><Mail size={14} /> {school.principalEmail}</p>
              <p className="flex items-center gap-2"><Users size={14} /> {school.teachers.length} učiteľov</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Teacher list */}
      <Card className="mb-4">
        <h3 className="mb-3 font-semibold text-text">Učitelia</h3>
        <div className="space-y-2">
          {school.teachers.map((tid, i) => (
            <div key={tid} className="flex items-center justify-between rounded-lg bg-surface-hover p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-primary text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </div>
                <div>
                  <p className="text-sm font-medium text-text">{tid === school.coordinatorId ? 'Koordinátor' : 'Učiteľ'}</p>
                  <p className="text-xs text-text-muted">{tid}</p>
                </div>
              </div>
              {tid === school.coordinatorId && <BadgePill variant="info">Koordinátor</BadgePill>}
            </div>
          ))}
        </div>
      </Card>

      {/* Coordinator: invite panel */}
      {user.role === 'coordinator' && (
        <Card>
          <h3 className="mb-3 font-semibold text-text flex items-center gap-2"><UserPlus size={18} /> Pozvať učiteľa</h3>
          <div className="flex gap-2">
            <Input placeholder="email@skola.sk" className="flex-1" />
            <Button><Send size={16} /> Pozvať</Button>
          </div>
          <div className="mt-4 space-y-2">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Odoslané pozvánky</p>
            {mockInvites.map(inv => (
              <div key={inv.email} className="flex items-center justify-between rounded-lg bg-surface-hover p-3 text-sm">
                <span className="text-text-secondary">{inv.email}</span>
                <BadgePill variant={inv.status === 'accepted' ? 'success' : 'warning'}>
                  {inv.status === 'accepted' ? 'Prijatá' : 'Čaká'}
                </BadgePill>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
