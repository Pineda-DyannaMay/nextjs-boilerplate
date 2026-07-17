'use client'

import { Book } from '@/lib/types'

interface BookCardProps {
  book: Book
  onClick: () => void
}

const statusConfig = {
  want_to_read: { label: 'Want to Read', color: 'bg-blue-100 text-blue-800' },
  reading: { label: 'Reading', color: 'bg-green-100 text-green-800' },
  finished: { label: 'Finished', color: 'bg-purple-100 text-purple-800' },
}

export function BookCard({ book, onClick }: BookCardProps) {
  const statusInfo = statusConfig[book.status]

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      {/* Cover Image */}
      <div className="aspect-[2/3] bg-gray-100 relative">
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className="h-16 w-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
        )}
        
        {/* Progress Bar Overlay (for reading books) */}
        {book.status === 'reading' && book.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200 bg-opacity-75">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${book.progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-4 space-y-2">
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-2">{book.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-1">{book.author}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
            {statusInfo.label}
          </span>

          {/* Rating (for finished books) */}
          {book.status === 'finished' && book.rating && (
            <div className="flex items-center gap-1">
              <svg className="h-4 w-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <span className="text-sm text-gray-600">{book.rating}/5</span>
            </div>
          )}

          {/* Progress percentage (for reading books) */}
          {book.status === 'reading' && book.progress > 0 && (
            <span className="text-xs text-gray-500">{book.progress}%</span>
          )}
        </div>
      </div>
    </div>
  )
}
