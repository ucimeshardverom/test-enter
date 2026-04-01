import { useAppState } from '../context/AppStateContext'
import { mockQuests } from '../data'
import type { QuestScope } from '../types'

export function useQuests(programYearId: string, scope: QuestScope = 'teacher') {
  const { state } = useAppState()

  const yearQuests = mockQuests.filter(q => q.programYearId === programYearId && q.scope === scope)
  const bigQuests = yearQuests.filter(q => q.type === 'big')
  const miniQuests = yearQuests.filter(q => q.type === 'mini')

  const isQuestCompleted = (questId: string): boolean => {
    const quest = mockQuests.find(q => q.id === questId)
    if (!quest) return false

    if (quest.type === 'mini') {
      return state.completedQuestIds.has(questId)
    }

    // Big quest is completed when all child quests are completed
    return quest.childQuestIds.every(id => state.completedQuestIds.has(id))
  }

  const getQuestProgress = (questId: string): { completed: number; total: number; percentage: number } => {
    const quest = mockQuests.find(q => q.id === questId)
    if (!quest) return { completed: 0, total: 0, percentage: 0 }

    if (quest.type === 'mini') {
      const done = state.completedQuestIds.has(questId) ? 1 : 0
      return { completed: done, total: 1, percentage: done * 100 }
    }

    const total = quest.childQuestIds.length
    const completed = quest.childQuestIds.filter(id => state.completedQuestIds.has(id)).length
    return { completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 }
  }

  const overallProgress = (() => {
    const total = miniQuests.length
    const completed = miniQuests.filter(q => state.completedQuestIds.has(q.id)).length
    return { completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 }
  })()

  return { bigQuests, miniQuests, isQuestCompleted, getQuestProgress, overallProgress }
}
