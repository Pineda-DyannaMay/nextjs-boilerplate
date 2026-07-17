# BookmarkVault Setup Guide

## Quick Start

### 1. Database Setup

1. Go to your Supabase project dashboard: https://nxlbsfqqhuegjjtfuxkd.supabase.co
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `supabase/schema.sql` and paste it
5. Click **Run** (or press Ctrl+Enter)

### 2. Install Dependencies

Already installed, but if needed:
```bash
npm install
```

### 3. Environment Variables

Your `.env.local` file is already configured with:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create Your First Account

1. Navigate to `/signup`
2. Create an account with email and password
3. You'll be redirected to login
4. Sign in and start adding books!

## Features Implemented

### ✅ Authentication
- Email/password signup and login
- Session persistence
- Protected routes
- User-specific data isolation (RLS)

### ✅ Book Management
- **Add Books**: Title, author, status, cover URL, notes, rating, progress
- **View Books**: Grid layout with cover images and status badges
- **Edit Books**: Inline editing in detail modal
- **Delete Books**: Confirmation dialog before deletion

### ✅ Organization
- **Filter by Status**: All, Want to Read, Reading, Finished
- **Search**: Real-time filtering by title or author
- **Status Tabs**: Shows count for each status

### ✅ Reading Progress
- **Progress Slider**: 0-100% tracking
- **Visual Progress Bars**: Shows on book cards for "Reading" status
- **Automatic Updates**: Progress saved in real-time

### ✅ Rating System
- **Star Rating**: 1-5 stars for finished books
- **Conditional Display**: Only shown for books marked as "Finished"
- **Visual Feedback**: Interactive star selection

### ✅ User Experience
- **Loading States**: Spinners during async operations
- **Error Handling**: Clear error messages
- **Empty States**: Helpful messages when no books found
- **Responsive Design**: Works on mobile, tablet, and desktop

## Responsive Design Features

### Mobile (< 640px)
- Single column book grid
- Stacked form layouts
- Full-width buttons
- Hamburger-friendly navbar
- Touch-optimized modals

### Tablet (640px - 1024px)
- 2-column book grid
- Optimized modal sizes
- Adaptive search bar

### Desktop (> 1024px)
- 3-4 column book grid
- Side-by-side layouts
- Maximum content width (7xl container)

## Component Structure

```
app/
├── (root)
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Home - redirects to dashboard or login
│   ├── login/page.tsx      # Login page
│   ├── signup/page.tsx     # Signup page
│   └── dashboard/
│       ├── layout.tsx      # Protected dashboard layout
│       └── page.tsx        # Main dashboard with books

components/
├── protected-route.tsx     # Auth guard wrapper
├── navbar.tsx              # Navigation with user menu
├── add-book-modal.tsx      # Add new book form
├── book-card.tsx           # Book grid item
└── book-detail-modal.tsx   # View/edit/delete book

lib/
├── auth-context.tsx        # Auth state management
├── supabase.ts            # Supabase client
└── types.ts               # TypeScript interfaces
```

## Database Schema

### Books Table

| Field | Type | Constraints |
|-------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| title | TEXT | Required |
| author | TEXT | Required |
| status | TEXT | want_to_read \| reading \| finished |
| cover_url | TEXT | Optional URL |
| notes | TEXT | Max 500 chars |
| rating | INTEGER | 1-5, only for finished |
| progress | INTEGER | 0-100 |
| created_at | TIMESTAMPTZ | Auto-generated |
| updated_at | TIMESTAMPTZ | Auto-updated |

### Row Level Security (RLS)

All data is automatically isolated per user:
- Users can only view their own books
- Users can only create/update/delete their own books
- Enforced at the database level

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: React Context API

## Common Tasks

### Add a Book
1. Click "+ Add Book" button
2. Fill in title and author (required)
3. Select reading status
4. Optionally add cover URL, notes, rating, and progress
5. Click "Add Book"

### Edit a Book
1. Click on any book card
2. Click "Edit Book" button
3. Modify any fields
4. Click "Save Changes"

### Delete a Book
1. Click on any book card
2. Click "Delete Book" button
3. Confirm deletion

### Filter Books
- Click any status tab: All, Want to Read, Reading, Finished
- Use search bar to filter by title or author

## Troubleshooting

### "Failed to fetch books"
- Verify Supabase credentials in `.env.local`
- Check that the books table exists
- Ensure RLS policies are active

### "Permission denied"
- Make sure you're logged in
- Verify user_id matches in database

### Build errors
```bash
npm run build
```
Check console for specific TypeScript or compilation errors

### Development server not starting
```bash
# Kill any process on port 3000
npx kill-port 3000
# Restart dev server
npm run dev
```

## Next Steps (Future Enhancements)

- [ ] Tags/categories for books
- [ ] Sort options (by title, author, date)
- [ ] Export/import book data
- [ ] Book recommendations
- [ ] Reading statistics dashboard
- [ ] Dark mode
- [ ] Cover image upload (vs URL only)
- [ ] ISBN lookup with external API

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
