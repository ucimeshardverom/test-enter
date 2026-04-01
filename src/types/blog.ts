export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  authorName: string
  coverImageUrl: string
  publishedAt: string
  tags: string[]
  readTimeMinutes: number
}
