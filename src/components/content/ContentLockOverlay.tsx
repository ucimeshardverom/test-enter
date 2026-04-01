import { Lock } from 'lucide-react'
import { Link } from 'react-router'

export default function ContentLockOverlay() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-locked-bg/90 backdrop-blur-[2px]">
      <div className="rounded-full bg-surface p-3 shadow-sm">
        <Lock size={24} className="text-locked" />
      </div>
      <p className="mt-3 px-4 text-center text-sm font-medium text-text-secondary">
        Dostupné pre registrované školy
      </p>
      <Link
        to="/moja-skola/registracia"
        className="mt-2 text-xs font-semibold text-primary hover:underline"
      >
        Zaregistrovať školu
      </Link>
    </div>
  )
}
