import { useState } from 'react'
import { Mail, Calendar, School as SchoolIcon, Upload, FileText, CheckCircle2, Shield } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockBadges, mockSchools } from '../../data'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Tabs from '../../components/ui/Tabs'
import Avatar from '../../components/ui/Avatar'
import BadgePill from '../../components/ui/Badge'
import BadgeGrid from '../../components/gamification/BadgeGrid'

const roleLabels: Record<string, string> = {
  teacher_independent: 'Nezávislý učiteľ',
  teacher_school: 'Školský učiteľ',
  coordinator: 'Koordinátor',
  admin: 'Administrátor',
}

const tabs = [
  { key: 'badges', label: 'Odznaky' },
  { key: 'certs', label: 'Certifikáty' },
  { key: 'gdpr', label: 'GDPR' },
  { key: 'history', label: 'História' },
]

export default function ProfilePage() {
  const { user } = useAuth()
  const [tab, setTab] = useState('badges')
  const school = user.schoolId ? mockSchools.find(s => s.id === user.schoolId) : null

  return (
    <div>
      <PageHeader title="Profil" />

      {/* User info */}
      <Card className="mb-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <Avatar name={`${user.firstName} ${user.lastName}`} size="lg" />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold text-text">{user.firstName} {user.lastName}</h2>
            <BadgePill variant="info" className="mt-1">{roleLabels[user.role]}</BadgePill>
            <div className="mt-3 space-y-1 text-sm text-text-secondary">
              <p className="flex items-center justify-center gap-2 sm:justify-start"><Mail size={14} /> {user.email}</p>
              <p className="flex items-center justify-center gap-2 sm:justify-start"><Calendar size={14} /> Člen od {new Date(user.createdAt).toLocaleDateString('sk-SK')}</p>
              {school && (
                <p className="flex items-center justify-center gap-2 sm:justify-start"><SchoolIcon size={14} /> {school.name}</p>
              )}
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{user.badges.length}</div>
            <div className="text-xs text-text-secondary">odznakov</div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={tab} onChange={setTab} />

      <div className="mt-6">
        {tab === 'badges' && (
          <Card>
            <h3 className="mb-4 font-semibold text-text">Zbierka odznakov</h3>
            <BadgeGrid badges={mockBadges} userBadges={user.badges} />
          </Card>
        )}

        {tab === 'certs' && (
          <Card>
            <h3 className="mb-4 font-semibold text-text">Certifikáty</h3>
            <div className="space-y-3">
              {user.badges.filter(b => b.awardedBy === 'auto').map((ub, i) => {
                const badge = mockBadges.find(b => b.id === ub.badgeId)
                return (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{badge?.iconEmoji ?? '📜'}</span>
                      <div>
                        <p className="text-sm font-medium text-text">{badge?.name ?? 'Certifikát'}</p>
                        <p className="text-xs text-text-muted">Získané: {new Date(ub.earnedAt).toLocaleDateString('sk-SK')}</p>
                      </div>
                    </div>
                    <button className="text-xs font-medium text-primary hover:underline">Stiahnuť PDF</button>
                  </div>
                )
              })}
              {user.badges.filter(b => b.awardedBy === 'auto').length === 0 && (
                <p className="text-sm text-text-secondary">Zatiaľ žiadne certifikáty.</p>
              )}
            </div>
          </Card>
        )}

        {tab === 'gdpr' && (
          <div className="space-y-4">
            {/* GDPR status */}
            <Card>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <Shield size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text">GDPR súhlas pre program</h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    Pre účasť v programe je potrebný podpísaný súhlas so spracovaním osobných údajov.
                    Stiahnite si šablónu, podpíšte a nahrajte naskenovaný dokument.
                  </p>
                </div>
              </div>
            </Card>

            {/* Uploaded document (mock — one uploaded, one not) */}
            <Card>
              <h3 className="mb-4 font-semibold text-text">Moje dokumenty</h3>
              <div className="space-y-3">
                {/* Uploaded consent */}
                <div className="flex items-center gap-3 rounded-lg border border-success/30 bg-success-light/30 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success-light">
                    <CheckCircle2 size={20} className="text-success" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-text">GDPR súhlas — Informatika pre každého 2025/2026</p>
                    <p className="text-xs text-text-muted">GDPR_Kovacova_Jana_2025.pdf · nahraný 15. 9. 2025</p>
                  </div>
                  <button className="text-xs font-medium text-primary hover:underline">Stiahnuť</button>
                </div>

                {/* Missing consent */}
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-warning p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-warning-light">
                    <FileText size={20} className="text-warning" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-text">GDPR súhlas — STEM v praxi 2025/2026</p>
                    <p className="text-xs text-text-muted">Ešte nenahraný</p>
                  </div>
                  <label className="cursor-pointer">
                    <div className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-dark transition-colors">
                      <Upload size={14} /> Nahrať
                    </div>
                    <input type="file" className="hidden" accept=".pdf,.jpg,.png" />
                  </label>
                </div>
              </div>
            </Card>

            {/* Download template */}
            <Card>
              <h3 className="mb-3 font-semibold text-text">Šablóna GDPR súhlasu</h3>
              <p className="text-sm text-text-secondary mb-4">
                Stiahnite si šablónu súhlasu, vytlačte, podpíšte a nahrajte naskenovaný alebo odfotený dokument.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm"><FileText size={14} /> Šablóna (PDF)</Button>
                <Button variant="outline" size="sm"><FileText size={14} /> Šablóna (DOCX)</Button>
              </div>
            </Card>
          </div>
        )}

        {tab === 'history' && (
          <Card>
            <h3 className="mb-4 font-semibold text-text">História aktivít</h3>
            <div className="space-y-3">
              {user.badges.sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime()).map((ub, i) => {
                const badge = mockBadges.find(b => b.id === ub.badgeId)
                return (
                  <div key={i} className="flex items-center gap-3 rounded-lg bg-surface-hover p-3">
                    <span className="text-lg">{badge?.iconEmoji ?? '✨'}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text">Získaný odznak: {badge?.name}</p>
                      <p className="text-xs text-text-muted">{badge?.description}</p>
                    </div>
                    <span className="text-xs text-text-muted">{new Date(ub.earnedAt).toLocaleDateString('sk-SK')}</span>
                  </div>
                )
              })}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
