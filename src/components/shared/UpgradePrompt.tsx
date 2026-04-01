import { Link } from 'react-router'
import { Lock, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

interface UpgradePromptProps {
  variant?: 'banner' | 'card' | 'inline'
}

export default function UpgradePrompt({ variant = 'banner' }: UpgradePromptProps) {
  if (variant === 'inline') {
    return (
      <Link to="/moja-skola/registracia" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
        Zaregistrujte svoju školu <ArrowRight size={14} />
      </Link>
    )
  }

  return (
    <div className={`rounded-xl border-2 border-dashed border-primary/30 bg-primary-light/50 p-5 ${variant === 'card' ? '' : 'mb-6'}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Lock size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text">Získajte plný prístup</h3>
            <p className="mt-1 text-sm text-text-secondary">
              Zaregistrujte svoju školu do programu ENTER a odomknite všetky micro:bit kurzy, granty na sady a súťaže.
            </p>
          </div>
        </div>
        <Link to="/moja-skola/registracia">
          <Button size="sm">
            Zaregistrovať školu <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
