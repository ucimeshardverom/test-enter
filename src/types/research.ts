export type FormFieldType = 'text' | 'textarea' | 'radio' | 'checkbox' | 'select' | 'number'

export interface FormField {
  id: string
  label: string
  type: FormFieldType
  options?: string[]
  required: boolean
}

export interface ResearchForm {
  id: string
  title: string
  description: string
  fields: FormField[]
  deadline: string
  programYearId: string
  status: 'open' | 'closed'
}
