import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CheckCircle2, Clock } from 'lucide-react'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import Stepper from '../../components/ui/Stepper'

export default function SchoolRegistrationPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)

  return (
    <div>
      <PageHeader title="Registrácia školy" description="Zaregistrujte svoju školu v 3 jednoduchých krokoch." backTo="/moja-skola" />
      <div className="mb-6">
        <Stepper steps={['Údaje o škole', 'Riaditeľ', 'Potvrdenie']} currentStep={step} />
      </div>

      <div className="mx-auto max-w-2xl">
        {step === 0 && (
          <Card>
            <h3 className="mb-4 font-semibold text-text">Údaje o škole</h3>
            <div className="space-y-4">
              <Input label="Názov školy" required placeholder="ZŠ s MŠ ..." />
              <Input label="Adresa" required placeholder="Ulica, číslo" />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Mesto" required placeholder="Bratislava" />
                <Input label="PSČ" required placeholder="831 01" />
              </div>
              <Input label="IČO" placeholder="12345678" />
              <Button onClick={() => setStep(1)}>Pokračovať</Button>
            </div>
          </Card>
        )}

        {step === 1 && (
          <Card>
            <h3 className="mb-4 font-semibold text-text">Kontakt na riaditeľa</h3>
            <p className="mb-4 text-sm text-text-secondary">
              Riaditeľ školy musí podpísať súhlasný formulár. Odošleme mu e-mail s pokynmi.
            </p>
            <div className="space-y-4">
              <Input label="Meno a priezvisko riaditeľa" required placeholder="Mgr. Ján Novák" />
              <Input label="E-mail riaditeľa" type="email" required placeholder="riaditel@skola.sk" />
              <Input label="Telefón riaditeľa" type="tel" placeholder="+421 9XX XXX XXX" />
              <div className="rounded-lg bg-surface-alt border border-border p-4">
                <h4 className="text-sm font-medium text-text mb-2">Súhlasný formulár</h4>
                <p className="text-xs text-text-secondary mb-3">
                  Nahrajte podpísaný formulár riaditeľa (PDF alebo sken). Formulár si môžete stiahnuť nižšie.
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Stiahnuť formulár</Button>
                  <label className="cursor-pointer">
                    <Button variant="secondary" size="sm" onClick={() => {}}>Nahrať podpísaný formulár</Button>
                  </label>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)}>Späť</Button>
                <Button onClick={() => setStep(2)}>Odoslať registráciu</Button>
              </div>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card className="text-center py-8">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-light">
              <CheckCircle2 size={32} className="text-success" />
            </div>
            <h2 className="text-xl font-bold text-text">Registrácia odoslaná!</h2>
            <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto">
              Vaša žiadosť o registráciu školy bola úspešne odoslaná. Riaditeľovi sme poslali e-mail s formulárom na podpis.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-warning-light px-4 py-2 text-sm text-amber-800">
              <Clock size={16} /> Čaká na schválenie (zvyčajne 2–3 pracovné dni)
            </div>
            <div className="mt-6">
              <Button onClick={() => navigate('/prehlad')}>Prejsť na nástenku</Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
