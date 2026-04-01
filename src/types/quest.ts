export type QuestType = 'big' | 'mini'
export type QuestScope = 'teacher' | 'school'

export type CriterionType =
  | 'course_complete'
  | 'webinar_attend'
  | 'contest_enter'
  | 'form_submit'
  | 'project_submit'

export interface QuestCriterion {
  type: CriterionType
  targetId: string
  label: string
}

export interface Quest {
  id: string
  programYearId: string
  title: string
  description: string
  type: QuestType
  parentQuestId: string | null
  childQuestIds: string[]
  badgeId: string
  completionCriteria: QuestCriterion[]
  iconEmoji: string
  scope: QuestScope
}
