export type WebinarStatus = 'upcoming' | 'live' | 'recorded'

export interface Webinar {
  id: string
  title: string
  description: string
  speaker: string
  date: string
  duration: string
  thumbnailUrl: string
  recordingUrl: string | null
  status: WebinarStatus
  programYearIds: string[]
  tags: string[]
}
