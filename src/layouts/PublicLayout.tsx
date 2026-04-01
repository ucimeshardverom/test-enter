import { Outlet } from 'react-router'
import { GraduationCap } from 'lucide-react'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-surface-alt">
      <header className="bg-surface border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <GraduationCap size={20} />
          </div>
          <span className="text-lg font-bold text-text">Erudo</span>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
