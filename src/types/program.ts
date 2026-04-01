export interface ProgramYear {
  id: string
  programId: string
  label: string
  startDate: string
  endDate: string
  questIds: string[]
  isActive: boolean
}

export interface EducationalProgram {
  id: string
  name: string
  slug: string
  description: string
  coverImageUrl: string
  color: string
  years: ProgramYear[]
}
