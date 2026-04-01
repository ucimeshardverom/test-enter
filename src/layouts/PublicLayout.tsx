import { Outlet } from 'react-router'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-surface-alt">
      <header className="bg-surface border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <img src="https://enter.study/wp-content/themes/enter/public/i/favicon.png?v=1.0" alt="ENTER" className="h-9 w-9 rounded-lg" />
          <span className="text-lg font-bold text-text">Program ENTER</span>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
