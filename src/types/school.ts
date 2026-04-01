export type SchoolStatus = 'pending' | 'approved' | 'rejected'

export interface School {
  id: string
  name: string
  address: string
  city: string
  principalName: string
  principalEmail: string
  coordinatorId: string
  status: SchoolStatus
  teachers: string[]
  programYearIds: string[]
  registeredAt: string
}
