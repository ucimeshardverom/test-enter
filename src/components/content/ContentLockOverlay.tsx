import { Lock } from 'lucide-react'

export default function ContentLockOverlay() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-locked-bg/30">
      <div className="rounded-full bg-surface p-3 shadow-sm">
        <Lock size={24} className="text-locked" />
      </div>
    </div>
  )
}
