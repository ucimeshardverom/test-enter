import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router'
import { Menu, Bell, BookOpen, Trophy, FolderOpen, ClipboardList, Award } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { useAuth } from '../../context/AuthContext'
import type { UserRole } from '../../types'

const roleLabels: Record<string, string> = {
  teacher_independent: 'Nezávislý učiteľ',
  teacher_school: 'Školský učiteľ',
  coordinator: 'Koordinátor',
  admin: 'Administrátor',
}

const roleOptions: { value: UserRole; label: string }[] = [
  { value: 'teacher_independent', label: 'Nezávislý učiteľ' },
  { value: 'teacher_school', label: 'Školský učiteľ' },
  { value: 'coordinator', label: 'Koordinátor' },
]

const mockNotifications = [
  {
    id: 'n1',
    icon: Trophy,
    color: 'text-amber-600 bg-amber-50',
    title: 'MICRO:BIT 3D CUP 2026',
    message: 'Registrácia do súťaže je otvorená — spojte programovanie, 3D tlač a kreativitu!',
    time: 'pred 2 hodinami',
    unread: true,
  },
  {
    id: 'n2',
    icon: Award,
    color: 'text-primary bg-primary-light',
    title: 'Získali ste odznak!',
    message: 'Odznak "Kurz dokončený" za kurz BBC micro:bit & MakeCode — Základný.',
    time: 'pred 1 dňom',
    unread: true,
  },
  {
    id: 'n3',
    icon: BookOpen,
    color: 'text-blue-600 bg-blue-50',
    title: 'Nový kurz dostupný',
    message: 'BBC micro:bit & Smart AI Lens Kit — objavte umelú inteligenciu v praxi.',
    time: 'pred 2 dňami',
    unread: false,
  },
  {
    id: 'n4',
    icon: FolderOpen,
    color: 'text-emerald-600 bg-emerald-50',
    title: 'Peter Novák zdieľal projekt',
    message: 'Meteostanica s micro:bitom — pozrite si nový projekt od kolegu.',
    time: 'pred 3 dňami',
    unread: false,
  },
  {
    id: 'n5',
    icon: ClipboardList,
    color: 'text-purple-600 bg-purple-50',
    title: 'Pripomienka: záverečný dotazník',
    message: 'Nezabudnite vyplniť záverečný dotazník programu ENTER do 30. 6.',
    time: 'pred 5 dňami',
    unread: false,
  },
]

export default function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, switchRole } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  const unreadCount = mockNotifications.filter(n => n.unread).length

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
    }
    if (notifOpen) document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [notifOpen])

  return (
    <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
      <button onClick={onMenuClick} className="rounded-lg p-2 text-text-muted hover:bg-surface-hover lg:hidden">
        <Menu size={20} />
      </button>

      <div className="flex-1" />

      <div className="flex items-center gap-4">
        {/* Role switcher (demo) */}
        <div className="hidden items-center gap-2 rounded-lg bg-accent-light px-3 py-1.5 sm:flex">
          <span className="text-xs font-medium text-amber-800">Demo rola:</span>
          <select
            value={user.role}
            onChange={e => switchRole(e.target.value as UserRole)}
            className="bg-transparent text-xs font-semibold text-amber-900 focus:outline-none cursor-pointer"
          >
            {roleOptions.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative rounded-lg p-2 text-text-muted hover:bg-surface-hover"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-xl border border-border bg-surface shadow-xl z-50">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h3 className="text-sm font-semibold text-text">Notifikácie</h3>
                <span className="text-xs text-text-muted">{unreadCount} neprečítané</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {mockNotifications.map(n => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-surface-hover transition-colors border-b border-border last:border-b-0 ${
                      n.unread ? 'bg-primary-light/30' : ''
                    }`}
                  >
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${n.color}`}>
                      <n.icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-text">{n.title}</p>
                      <p className="mt-0.5 text-xs text-text-secondary line-clamp-2">{n.message}</p>
                      <p className="mt-1 text-xs text-text-muted">{n.time}</p>
                    </div>
                    {n.unread && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                ))}
              </div>
              <div className="border-t border-border px-4 py-2 text-center">
                <button className="text-xs font-medium text-primary hover:underline">
                  Označiť všetky ako prečítané
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile link */}
        <Link to="/profil" className="flex items-center gap-3 rounded-lg px-2 py-1 hover:bg-surface-hover transition-colors">
          <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-text">{user.firstName} {user.lastName}</div>
            <div className="text-xs text-text-secondary">{roleLabels[user.role]}</div>
          </div>
        </Link>
      </div>
    </header>
  )
}
