// Database types for BookmarkVault

export type BookStatus = 'want_to_read' | 'reading' | 'finished'

export interface Book {
  id: string
  user_id: string
  title: string
  author: string
  status: BookStatus
  cover_url: string | null
  notes: string | null
  rating: number | null // 1-5, only for finished books
  progress: number // 0-100
  created_at: string
  updated_at: string
}

export interface BookInsert {
  title: string
  author: string
  status: BookStatus
  cover_url?: string | null
  notes?: string | null
  rating?: number | null
  progress?: number
}

export interface BookUpdate {
  title?: string
  author?: string
  status?: BookStatus
  cover_url?: string | null
  notes?: string | null
  rating?: number | null
  progress?: number
}
