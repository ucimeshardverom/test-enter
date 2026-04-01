import { Outlet } from 'react-router'
import Sidebar from '../components/navigation/Sidebar'
import TopBar from '../components/navigation/TopBar'
import { useState } from 'react'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-surface-alt">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 transform transition-transform lg:relative lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
          {/* Footer */}
          <footer className="mt-12 border-t border-border pt-4 pb-3">
            <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-text-muted">
              <span>&copy; 2026 Erudo o.z. · Platformu prevádzkuje občianske združenie Erudo · <a href="https://erudo.sk" className="font-medium text-primary hover:underline">Naša Misia</a> · <a href="#" className="font-medium text-primary hover:underline">GDPR</a> · <a href="#" className="font-medium text-primary hover:underline">Podmienky používania</a></span>
              <img src="https://erudo.sk/media/original_images/erudo-web-logo.png" alt="Erudo" className="h-4" />
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
