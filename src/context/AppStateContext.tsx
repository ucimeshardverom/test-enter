import { createContext, useContext, useReducer, type ReactNode } from 'react'

interface AppState {
  completedQuestIds: Set<string>
  completedCourseModuleIds: Set<string>
  attendedWebinarIds: Set<string>
  submittedFormIds: Set<string>
  enteredContestIds: Set<string>
  submittedProjectIds: Set<string>
  selectedProgramYearId: string
}

type Action =
  | { type: 'COMPLETE_QUEST'; questId: string }
  | { type: 'COMPLETE_MODULE'; moduleId: string }
  | { type: 'ATTEND_WEBINAR'; webinarId: string }
  | { type: 'SUBMIT_FORM'; formId: string }
  | { type: 'ENTER_CONTEST'; contestId: string }
  | { type: 'SUBMIT_PROJECT'; projectId: string }
  | { type: 'SET_PROGRAM_YEAR'; yearId: string }

const initialState: AppState = {
  completedQuestIds: new Set(['q1a', 'q1b']),
  completedCourseModuleIds: new Set(['c1m1', 'c1m2', 'c2m1', 'c2m2', 'c2m3', 'c2m4']),
  attendedWebinarIds: new Set(['w1', 'w2']),
  submittedFormIds: new Set(['r1']),
  enteredContestIds: new Set(),
  submittedProjectIds: new Set(['pr2']),
  selectedProgramYearId: 'py1',
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'COMPLETE_QUEST':
      return { ...state, completedQuestIds: new Set(state.completedQuestIds).add(action.questId) }
    case 'COMPLETE_MODULE':
      return { ...state, completedCourseModuleIds: new Set(state.completedCourseModuleIds).add(action.moduleId) }
    case 'ATTEND_WEBINAR':
      return { ...state, attendedWebinarIds: new Set(state.attendedWebinarIds).add(action.webinarId) }
    case 'SUBMIT_FORM':
      return { ...state, submittedFormIds: new Set(state.submittedFormIds).add(action.formId) }
    case 'ENTER_CONTEST':
      return { ...state, enteredContestIds: new Set(state.enteredContestIds).add(action.contestId) }
    case 'SUBMIT_PROJECT':
      return { ...state, submittedProjectIds: new Set(state.submittedProjectIds).add(action.projectId) }
    case 'SET_PROGRAM_YEAR':
      return { ...state, selectedProgramYearId: action.yearId }
    default:
      return state
  }
}

interface AppStateContextType {
  state: AppState
  dispatch: React.Dispatch<Action>
}

const AppStateContext = createContext<AppStateContextType | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}
