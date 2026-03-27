export interface Resource {
  id: string
  title: string
  description: string
  category: "programming" | "math" | "circuit" | "design" | "other"
  subject: string
  tags: string[]
  author: string
  uploadedAt: string
  downloads: number
  fileType: "pdf" | "slide" | "video" | "link"
}

export interface Question {
  id: string
  title: string
  body: string
  author: string
  postedAt: string
  tags: string[]
  answerCount: number
  isResolved: boolean
  upvotes: number
}

export interface Announcement {
  id: string
  title: string
  body: string
  category: "event" | "academic" | "club" | "general"
  postedAt: string
  isImportant: boolean
}
