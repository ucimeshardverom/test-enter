import { useState } from 'react'
import { mockResearchForms } from '../../data'
import { useAppState } from '../../context/AppStateContext'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import BadgePill from '../../components/ui/Badge'
import { CheckCircle2, ClipboardList } from 'lucide-react'

export default function ResearchFormPage() {
  const { state, dispatch } = useAppState()
  const [activeFormId, setActiveFormId] = useState<string | null>(null)

  const activeForm = mockResearchForms.find(f => f.id === activeFormId)

  return (
    <div>
      <PageHeader title="Výskum" description="Vyplňte výskumné dotazníky a pomôžte nám zlepšovať vzdelávanie na Slovensku." />

      {!activeForm ? (
        <div className="space-y-3">
          {mockResearchForms.map(form => {
            const submitted = state.submittedFormIds.has(form.id)
            return (
              <Card key={form.id} hover={!submitted} onClick={() => !submitted && form.status === 'open' && setActiveFormId(form.id)}>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-light">
                    {submitted ? <CheckCircle2 size={24} className="text-success" /> : <ClipboardList size={24} className="text-primary" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-text">{form.title}</h3>
                      {submitted && <BadgePill variant="success">Vyplnený</BadgePill>}
                      {form.status === 'closed' && !submitted && <BadgePill>Uzavretý</BadgePill>}
                      {form.status === 'open' && !submitted && <BadgePill variant="info">Otvorený</BadgePill>}
                    </div>
                    <p className="mt-1 text-sm text-text-secondary">{form.description}</p>
                    <p className="mt-1 text-xs text-text-muted">Uzávierka: {new Date(form.deadline).toLocaleDateString('sk-SK')}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="mx-auto max-w-2xl">
          <h2 className="mb-2 text-lg font-bold text-text">{activeForm.title}</h2>
          <p className="mb-6 text-sm text-text-secondary">{activeForm.description}</p>
          <div className="space-y-4">
            {activeForm.fields.map(field => {
              if (field.type === 'textarea') return <Textarea key={field.id} label={field.label} required={field.required} />
              if (field.type === 'radio' && field.options) return (
                <div key={field.id} className="space-y-1">
                  <label className="block text-sm font-medium text-text">{field.label}{field.required && <span className="text-error ml-1">*</span>}</label>
                  {field.options.map(opt => (
                    <label key={opt} className="flex items-center gap-2 py-1 text-sm text-text-secondary">
                      <input type="radio" name={field.id} className="accent-primary" /> {opt}
                    </label>
                  ))}
                </div>
              )
              if (field.type === 'checkbox' && field.options) return (
                <div key={field.id} className="space-y-1">
                  <label className="block text-sm font-medium text-text">{field.label}{field.required && <span className="text-error ml-1">*</span>}</label>
                  {field.options.map(opt => (
                    <label key={opt} className="flex items-center gap-2 py-1 text-sm text-text-secondary">
                      <input type="checkbox" className="accent-primary" /> {opt}
                    </label>
                  ))}
                </div>
              )
              if (field.type === 'select' && field.options) return (
                <div key={field.id} className="space-y-1">
                  <label className="block text-sm font-medium text-text">{field.label}{field.required && <span className="text-error ml-1">*</span>}</label>
                  <select className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm">
                    <option value="">Vyberte...</option>
                    {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              )
              return <Input key={field.id} label={field.label} type={field.type === 'number' ? 'number' : 'text'} required={field.required} />
            })}
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setActiveFormId(null)}>Zrušiť</Button>
              <Button onClick={() => { dispatch({ type: 'SUBMIT_FORM', formId: activeForm.id }); setActiveFormId(null) }}>Odoslať</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
