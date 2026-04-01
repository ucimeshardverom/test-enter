import { NavLink } from 'react-router'
import { clsx } from 'clsx'
import {
  LayoutDashboard, BookOpen, Trophy, GraduationCap, Video, FolderOpen,
  Medal, FileText, Headphones, Gift, ClipboardList, School, Users, User, X,
} from 'lucide-react'
import { useQuests } from '../../hooks/useQuests'
import { useAppState } from '../../context/AppStateContext'

const navGroups = [
  {
    label: 'Prehľad',
    items: [
      { to: '/prehlad', label: 'Nástenka', icon: LayoutDashboard },
      { to: '/nastenka-skoly', label: 'Nástenka školy', icon: School },
      { to: '/questy', label: 'Questy', icon: Trophy },
    ],
  },
  {
    label: 'Obsah',
    items: [
      { to: '/kurzy', label: 'Kurzy', icon: BookOpen },
      { to: '/webinare', label: 'Webináre', icon: Video },
      { to: '/projekty', label: 'Projekty', icon: FolderOpen },
      { to: '/sutaze', label: 'Súťaže', icon: Medal },
      { to: '/blog', label: 'Blog', icon: FileText },
      { to: '/podcasty', label: 'Podcasty', icon: Headphones },
    ],
  },
  {
    label: 'Ďalšie',
    items: [
      { to: '/granty', label: 'Granty', icon: Gift },
      { to: '/vyskum', label: 'Výskum', icon: ClipboardList },
    ],
  },
  {
    label: 'Škola',
    items: [
      { to: '/moje-triedy', label: 'Moje triedy', icon: Users },
      { to: '/moja-skola', label: 'Správa školy', icon: School },
    ],
  },
  {
    label: 'Moje',
    items: [
      { to: '/profil', label: 'Profil', icon: User },
    ],
  },
]

export default function Sidebar({ onClose }: { onClose: () => void }) {
  const { state } = useAppState()
  const { overallProgress } = useQuests(state.selectedProgramYearId)

  return (
    <div className="flex h-full flex-col border-r border-border bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <GraduationCap size={20} />
          </div>
          <span className="text-lg font-bold text-text">Erudo</span>
        </div>
        <button onClick={onClose} className="rounded-lg p-1 text-text-muted hover:bg-surface-hover lg:hidden">
          <X size={20} />
        </button>
      </div>

      {/* Quest mini progress */}
      <NavLink to="/questy" onClick={onClose} className="mx-4 mt-4 block rounded-lg bg-primary-light p-3 transition-shadow hover:shadow-md hover:bg-primary-light/80">
        <div className="mb-1 text-xs font-medium text-primary">Postup v questoch</div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-primary/20">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${overallProgress.percentage}%` }} />
          </div>
          <span className="text-xs font-bold text-primary">{overallProgress.percentage}%</span>
        </div>
      </NavLink>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map(group => (
          <div key={group.label} className="mb-4">
            <div className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {group.label}
            </div>
            {group.items.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text',
                )}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </div>
  )
}
