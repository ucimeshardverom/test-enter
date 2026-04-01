import { Search } from 'lucide-react'
import { clsx } from 'clsx'

interface FilterBarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  placeholder?: string
  tabs?: { key: string; label: string }[]
  activeTab?: string
  onTabChange?: (key: string) => void
}

export default function FilterBar({ searchValue, onSearchChange, placeholder = 'Hľadať...', tabs, activeTab, onTabChange }: FilterBarProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative max-w-xs flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      {tabs && onTabChange && (
        <div className="flex gap-1 rounded-lg bg-surface-hover p-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={clsx(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                activeTab === tab.key
                  ? 'bg-surface text-text shadow-sm'
                  : 'text-text-secondary hover:text-text',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
