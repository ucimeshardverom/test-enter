import { clsx } from 'clsx'

interface TabsProps {
  tabs: { key: string; label: string }[]
  activeTab: string
  onChange: (key: string) => void
}

export default function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 rounded-lg bg-surface-hover p-1">
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={clsx(
            'rounded-md px-4 py-2 text-sm font-medium transition-colors',
            activeTab === tab.key
              ? 'bg-surface text-text shadow-sm'
              : 'text-text-secondary hover:text-text',
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
