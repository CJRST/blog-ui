export interface CommentResponse {
  id: number
  postId: number
  authorName: string
  content: string
  approved: boolean
  createdAt: string
}
