import { useState } from 'react'
import { useNavigate } from 'react-router'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import Stepper from '../../components/ui/Stepper'
import { Plus, Trash2 } from 'lucide-react'

export default function ProjectSubmitPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [materials, setMaterials] = useState('')
  const [steps, setSteps] = useState([{ title: '', content: '' }])

  const addStep = () => setSteps([...steps, { title: '', content: '' }])
  const removeStep = (i: number) => setSteps(steps.filter((_, idx) => idx !== i))

  return (
    <div>
      <PageHeader title="Nový projekt" description="Zdieľajte svoj projekt s komunitou učiteľov." backTo="/projekty" />
      <div className="mb-6">
        <Stepper steps={['Základné info', 'Postup', 'Náhľad']} currentStep={step} />
      </div>

      {step === 0 && (
        <Card>
          <div className="space-y-4">
            <Input label="Názov projektu" value={title} onChange={e => setTitle(e.target.value)} required placeholder="Napr. Meteostanica s micro:bitom" />
            <Textarea label="Popis" value={description} onChange={e => setDescription(e.target.value)} required placeholder="Stručný popis projektu..." />
            <Input label="Materiál (čiarkou oddelený)" value={materials} onChange={e => setMaterials(e.target.value)} placeholder="micro:bit, senzor, káble" />
            <Button onClick={() => setStep(1)}>Ďalej</Button>
          </div>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <h3 className="mb-4 font-semibold text-text">Kroky postupu</h3>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white text-sm font-bold mt-1">
                  {i + 1}
                </div>
                <div className="flex-1 space-y-2">
                  <Input placeholder="Názov kroku" value={s.title} onChange={e => { const n = [...steps]; n[i].title = e.target.value; setSteps(n) }} />
                  <Textarea placeholder="Popis kroku..." value={s.content} onChange={e => { const n = [...steps]; n[i].content = e.target.value; setSteps(n) }} />
                </div>
                {steps.length > 1 && (
                  <button onClick={() => removeStep(i)} className="mt-1 rounded-lg p-2 text-text-muted hover:bg-error-light hover:text-error">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addStep}><Plus size={14} /> Pridať krok</Button>
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={() => setStep(0)}>Späť</Button>
            <Button onClick={() => setStep(2)}>Ďalej</Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <h3 className="mb-4 font-semibold text-text">Náhľad projektu</h3>
          <div className="rounded-lg bg-surface-alt p-4">
            <h4 className="text-lg font-bold text-text">{title || 'Bez názvu'}</h4>
            <p className="mt-2 text-sm text-text-secondary">{description || 'Bez popisu'}</p>
            {materials && (
              <div className="mt-3">
                <span className="text-sm font-medium text-text">Materiál: </span>
                <span className="text-sm text-text-secondary">{materials}</span>
              </div>
            )}
            <div className="mt-4 space-y-3">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-sm font-bold text-primary">{i + 1}.</span>
                  <div>
                    <p className="text-sm font-medium text-text">{s.title || 'Bez názvu'}</p>
                    <p className="text-sm text-text-secondary">{s.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)}>Späť</Button>
            <Button onClick={() => navigate('/projekty')}>Odoslať projekt</Button>
          </div>
        </Card>
      )}
    </div>
  )
}
