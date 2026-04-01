import { clsx } from 'clsx'
import { Check } from 'lucide-react'

interface StepperProps {
  steps: string[]
  currentStep: number
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((label, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className={clsx(
              'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
              i < currentStep && 'bg-primary text-white',
              i === currentStep && 'bg-primary text-white ring-2 ring-primary/30',
              i > currentStep && 'bg-surface-hover text-text-muted',
            )}>
              {i < currentStep ? <Check size={16} /> : i + 1}
            </div>
            <span className={clsx(
              'hidden text-sm sm:block',
              i <= currentStep ? 'font-medium text-text' : 'text-text-muted',
            )}>
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={clsx(
              'h-px w-8 sm:w-12',
              i < currentStep ? 'bg-primary' : 'bg-border',
            )} />
          )}
        </div>
      ))}
    </div>
  )
}
