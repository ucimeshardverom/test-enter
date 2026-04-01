import { useParams, useNavigate } from 'react-router'
import { mockGrants } from '../../data'
import { useContentAccess } from '../../hooks/useContentAccess'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import UpgradePrompt from '../../components/shared/UpgradePrompt'

export default function GrantApplicationPage() {
  const { grantId } = useParams()
  const navigate = useNavigate()
  const grant = mockGrants.find(g => g.id === grantId)

  if (!grant) return <div className="py-12 text-center text-text-secondary">Grant nenájdený</div>

  const { isLocked } = useContentAccess(grant.accessTier)

  if (isLocked) {
    return (
      <div>
        <PageHeader title={grant.title} backTo="/granty" />
        <UpgradePrompt variant="card" />
      </div>
    )
  }

  if (grant.status === 'closed') {
    return (
      <div>
        <PageHeader title={grant.title} backTo="/granty" />
        <Card className="text-center py-8">
          <p className="text-text-secondary">Tento grant je už uzavretý.</p>
        </Card>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title={`Žiadosť: ${grant.title}`} description={grant.description} backTo="/granty" />
      <Card className="mx-auto max-w-2xl">
        <div className="mb-4 rounded-lg bg-success-light p-3 text-sm text-success">
          Výška grantu: <strong>{grant.amount}</strong> &middot; Uzávierka: {new Date(grant.deadline).toLocaleDateString('sk-SK')}
        </div>
        <div className="space-y-4">
          {grant.applicationFields.map(field => {
            if (field.type === 'textarea') {
              return <Textarea key={field.id} label={field.label} required={field.required} />
            }
            return <Input key={field.id} label={field.label} type={field.type === 'number' ? 'number' : 'text'} required={field.required} />
          })}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => navigate('/granty')}>Zrušiť</Button>
            <Button onClick={() => navigate('/granty')}>Odoslať žiadosť</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
