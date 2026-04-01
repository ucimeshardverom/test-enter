import { clsx } from 'clsx'
import { ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react'
import { useState } from 'react'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import type { Quest } from '../../types'
import { useQuests } from '../../hooks/useQuests'
import { mockQuests } from '../../data'

interface QuestCardProps {
  quest: Quest
}

export default function QuestCard({ quest }: QuestCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { isQuestCompleted, getQuestProgress } = useQuests(quest.programYearId)
  const progress = getQuestProgress(quest.id)
  const completed = isQuestCompleted(quest.id)
  const childQuests = mockQuests.filter(q => quest.childQuestIds.includes(q.id))

  return (
    <Card className={clsx(completed && 'border-success/30 bg-success-light/30')}>
      <div
        className="flex cursor-pointer items-start gap-3"
        onClick={() => quest.type === 'big' && setExpanded(!expanded)}
      >
        <span className="text-3xl">{quest.iconEmoji}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-text">{quest.title}</h3>
            {completed && <CheckCircle2 size={18} className="text-success" />}
          </div>
          <p className="mt-0.5 text-sm text-text-secondary">{quest.description}</p>
          {quest.type === 'big' && (
            <div className="mt-3">
              <ProgressBar percentage={progress.percentage} showLabel />
              <p className="mt-1 text-xs text-text-muted">
                {progress.completed} z {progress.total} splnených
              </p>
            </div>
          )}
        </div>
        {quest.type === 'big' && (
          <button className="shrink-0 rounded-lg p-1 text-text-muted hover:bg-surface-hover">
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        )}
      </div>

      {expanded && childQuests.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-border pt-4">
          {childQuests.map(child => {
            const done = isQuestCompleted(child.id)
            return (
              <div key={child.id} className={clsx(
                'flex items-center gap-3 rounded-lg px-3 py-2',
                done ? 'bg-success-light/50' : 'bg-surface-hover/50',
              )}>
                {done
                  ? <CheckCircle2 size={18} className="text-success shrink-0" />
                  : <Circle size={18} className="text-text-muted shrink-0" />
                }
                <div className="min-w-0 flex-1">
                  <span className={clsx('text-sm font-medium', done && 'line-through text-text-muted')}>
                    {child.iconEmoji} {child.title}
                  </span>
                  <p className="text-xs text-text-secondary">{child.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}
