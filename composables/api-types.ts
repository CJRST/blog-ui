export interface ApiPage<T> {
  content: T[]
  number: number
  size: number
  totalElements: number
  totalPages: number
}

export interface PostSummary {
  id: number
  title: string
  slug: string
  summary?: string
  publishedAt?: string
  category?: string
  tags: string[]
}

export interface PostDetail {
  id: number
  title: string
  slug: string
  markdownContent: string
  renderedContent: string
  summary?: string
  publishedAt?: string
  viewCount: number
  category?: string
  tags: string[]
}

export interface LoginResponse {
  token: string
  tokenType: string
  expiresAt: string
}
