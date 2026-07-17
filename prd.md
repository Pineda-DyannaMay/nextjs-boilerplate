# Product Requirements Document: Bookmark Vault

**Development Timeline**: 2-3 weeks  
**Tech Stack**: React + Supabase + Context7 (via Kiro Powers)  
**Target**: MVP with core book management features

---

## 1. Overview & Problem Statement

### The Problem

Book lovers face a common challenge: managing their reading lists across fragmented systems. Currently, people rely on:

- **Physical sticky notes** that get lost or damaged
- **Random notes apps** where book lists get buried under other content
- **Browser bookmarks** that become cluttered and lack metadata
- **Screenshots** saved to photo libraries without organization
- **Memory alone**, leading to forgotten recommendations

This fragmentation results in:
- Duplicate book purchases
- Lost track of books friends recommended
- No clear view of reading history or progress
- Difficulty remembering personal thoughts about books
- Wasted time searching for "that book someone mentioned"

### The Solution

**Bookmark Vault** provides a dedicated, centralized place to save, organize, and track books. It serves as a personal library that captures everything from impulse "want to read" additions to detailed notes on finished books.

---

## 2. Goals & Success Metrics

### Primary Goals

1. Enable users to capture book ideas instantly without friction
2. Provide clarity on reading status (want to read, reading, finished)
3. Surface forgotten books through browsing and filtering
4. Preserve personal reflections and ratings for future reference

### Success Metrics

- **Adoption**: 100+ books added per active user within first 3 months
- **Engagement**: 60% of users return weekly to add or update books
- **Completion**: Users mark at least 20% of "Reading" books as "Finished"
- **Retention**: 70% of users active after 30 days
- **Task Success**: 90% of users can find a specific book within 10 seconds

---

## 3. Target Users / Personas

### Primary Persona: "The Avid Reader"

**Sarah, 32, Marketing Manager**

- Reads 2-3 books per month across fiction and non-fiction
- Gets recommendations from podcasts, friends, and social media
- Frustrated by forgetting book titles or buying duplicates
- Values personal notes to remember why she wanted a book
- Wants to track reading goals and celebrate progress

### Secondary Persona: "The Aspirational Reader"

**Marcus, 28, Software Developer**

- Saves dozens of book recommendations but reads 5-10 books per year
- Overwhelmed by the backlog of "want to read" titles
- Needs help prioritizing which book to start next
- Appreciates visual organization (cover images, categories)
- Would benefit from progress tracking to build reading habits

### Tertiary Persona: "The Book Club Organizer"

**Linda, 45, Teacher**

- Manages reading lists for personal reading and book clubs
- Needs to organize books by genre, theme, or discussion date
- Wants to keep notes on discussion points and member reactions
- Values being able to find books by specific criteria quickly

---

## 4. Core Features (MVP Scope)

### 4.1 Add a Book (Simplified)

**Required Fields:**
- Title (text input)
- Author (text input)
- Status: Want to Read | Reading | Finished (dropdown)

**Optional Fields:**
- Cover image URL (text input, manual paste)
- Notes (textarea, max 500 chars)
- Rating (1-5 stars, only for Finished books)

**Implementation:**
- Single form, no ISBN lookup in MVP
- Auto-populate `created_at` timestamp
- No file upload in v1 (URL only for covers)

### 4.2 View & Browse Books

**List View:**
- Grid display with cover thumbnails (or placeholder)
- Show: Title, Author, Status badge
- Filter by status tabs: All | Want to Read | Reading | Finished
- Simple text search (title/author only)

**Detail View:**
- Modal/page showing full book details
- Edit and Delete buttons
- All fields editable inline

### 4.3 Edit & Delete Books

**Edit:**
- Click book card to open detail view
- Edit any field and save
- Changes auto-save or require explicit "Save" button

**Delete:**
- Confirmation dialog ("Are you sure?")
- Permanent deletion (no archive in MVP)

### 4.4 Reading Progress (Simplified)

**Progress Options:**
- Percentage only (0-100%, slider or input)
- Visual progress bar on book cards

**No MVP:**
- Page/chapter tracking
- Reading history/streaks
- Estimated completion time

---

## 5. User Stories (MVP)

### Adding Books

- **As a user**, I want to quickly add a book with title, author, and status, so that I can capture books without friction.
- **As a user**, I want to add a cover image URL, so that my library looks visual and organized.
- **As a user**, I want to add personal notes when saving a book, so that I remember why it was recommended.

### Viewing & Finding Books

- **As a user**, I want to see all my books in a grid view, so that I can browse visually.
- **As a user**, I want to filter books by status (Want to Read/Reading/Finished), so that I can focus on what's relevant.
- **As a user**, I want to search for a book by title or author, so that I can quickly find a specific book.

### Managing Books

- **As a user**, I want to edit book details after adding them, so that I can update information.
- **As a user**, I want to delete books I'm no longer interested in, so that my list stays clean.
- **As a user**, I want to rate finished books (1-5 stars), so that I remember which ones I loved.

### Tracking Progress

- **As a user**, I want to mark my reading progress as a percentage, so that I can track how far I've come.
- **As a user**, I want to see a progress bar on each book card, so that I can quickly see what's in progress.

---

## 6. Technical Architecture

### Tech Stack

**Frontend:**
- React (Vite or Create React App)
- Tailwind CSS for styling
- React Router for navigation

**Backend & Database:**
- **Supabase** (via Kiro Power)
  - PostgreSQL database
  - Built-in authentication
  - Row Level Security (RLS) for data privacy
  - Real-time subscriptions (optional for live updates)

**Development Tools:**
- **Context7 MCP** (via Kiro Power) for library documentation
- Kiro IDE for AI-assisted development

### Supabase Setup

**Authentication:**
- Email/password authentication
- Social auth optional (Google, GitHub)
- Session management handled by Supabase client

**Database Schema:**

```sql
-- Users table (auto-created by Supabase Auth)

-- Books table
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('want_to_read', 'reading', 'finished')),
  cover_url TEXT,
  notes TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_books_user_id ON books(user_id);
CREATE INDEX idx_books_status ON books(status);
CREATE INDEX idx_books_created_at ON books(created_at DESC);

-- Enable Row Level Security
ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own books"
  ON books FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own books"
  ON books FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own books"
  ON books FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own books"
  ON books FOR DELETE
  USING (auth.uid() = user_id);
```

**Supabase Client Configuration:**

```javascript
// supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Data Flow

1. **User Authentication:**
   - User signs up/logs in via Supabase Auth
   - Session token stored in localStorage
   - All API requests include auth token

2. **CRUD Operations:**
   - Frontend → Supabase Client → PostgreSQL
   - RLS policies enforce user data isolation
   - Real-time updates optional via Supabase subscriptions

3. **Data Privacy:**
   - Each user only sees their own books (RLS)
   - No shared data between users in MVP
   - Supabase handles security headers and CORS

### Environment Variables

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## 7. Non-Functional Requirements (Simplified)

### Performance

- Page load time: < 3 seconds
- Search/filter response: < 500ms
- Supabase queries optimized with indexes
- Lazy load book covers

### Data & Security

- User authentication required (Supabase Auth)
- Row Level Security enforces data isolation
- HTTPS only (enforced by Supabase)
- Input validation on frontend and database constraints

### Deployment

- Frontend: Vercel or Netlify (static hosting)
- Backend: Supabase (managed hosting)
- No custom server needed

---

## 8. Out of Scope (MVP)

The following features are **deferred** to keep MVP lean:

- Tags/genres/categories
- Custom collections/shelves
- ISBN/API auto-lookup for book metadata
- File upload for cover images (URL only in MVP)
- Advanced search (full-text, multiple filters)
- Sort options (A-Z, by rating, by date)
- Batch operations (multi-select delete)
- Export/import data (CSV, JSON)
- Social features (sharing, reviews)
- Reading statistics dashboard
- Mobile apps (web-only in MVP)
- Offline support
- Password reset flow (use Supabase default)
- Email verification (optional in MVP)

---

## 9. Development Plan (Using Kiro Powers)

### Week 1: Setup & Authentication

**Tasks:**
1. Initialize React project (Vite + Tailwind CSS)
2. Set up Supabase project (database + auth)
3. Use **Context7 MCP** via Kiro to reference:
   - Supabase Auth documentation
   - React Router documentation
   - Tailwind CSS component patterns
4. Implement authentication:
   - Sign up / login form
   - Session persistence
   - Protected routes
5. Create basic layout (navbar, main content area)

**Kiro Power Usage:**
- `kiro_powers` → activate `context7` for Supabase docs
- `kiro_powers` → activate `supabase-hosted` for database setup

### Week 2: Core Features

**Tasks:**
1. Database schema setup (books table + RLS policies)
2. Use **Context7** to reference:
   - Supabase JavaScript client documentation
   - React hooks best practices
3. Build core CRUD functionality:
   - Add book form
   - Book list view (grid with filters)
   - Book detail modal/page
   - Edit/delete functionality
4. Implement status filtering (tabs: All, Want to Read, Reading, Finished)
5. Basic text search (title/author)

**Kiro Power Usage:**
- `kiro_powers` → use `supabase` tools for queries and RLS setup
- `kiro_powers` → use `context7` for React component patterns

### Week 3: Polish & Deploy

**Tasks:**
1. Add progress tracking (percentage slider + visual bar)
2. Rating system (star input for finished books)
3. Responsive design (mobile, tablet, desktop)
4. Error handling and loading states
5. Use **Context7** to reference:
   - Vercel deployment documentation
   - Environment variables setup
6. Deploy to Vercel/Netlify

**Kiro Power Usage:**
- `kiro_powers` → use `context7` for deployment best practices

---

## 10. Future Enhancements (Post-MVP)

### Phase 2: Enhanced Organization (v1.1)
- Tags/genres/categories
- Custom collections/shelves
- Sort options (A-Z, by rating, by date)
- Advanced search with multiple filters

### Phase 3: Smart Features (v1.2)
- ISBN/API auto-lookup (Google Books API)
- Cover image file upload
- Export/import data (CSV, JSON)
- Reading statistics dashboard

### Phase 4: Social & Discovery (v2.0)
- Share book lists with friends
- Book recommendations
- Integration with Goodreads API
- Reading challenges

### Phase 5: Extended Platform (v2.1)
- Mobile apps (iOS, Android)
- Offline support with sync
- Browser extension
- E-reader integrations

---

## 11. Kiro Powers Reference

### Context7 MCP

**Purpose**: Access up-to-date documentation for libraries and frameworks

**Usage in this project:**
- Supabase documentation (auth, database, RLS)
- React best practices and hooks
- Tailwind CSS component patterns
- Deployment guides (Vercel, Netlify)

**How to use in Kiro:**
```javascript
// Kiro will use Context7 automatically when you ask for:
// "Show me Supabase Auth examples"
// "How do I set up Row Level Security?"
// "Best practices for React state management"
```

### Supabase-Hosted Power

**Purpose**: Build fullstack apps with Supabase backend

**Features used:**
- PostgreSQL database with RLS
- Built-in authentication (email/password)
- Real-time subscriptions (optional)
- Auto-generated REST API

**How to use in Kiro:**
```javascript
// Kiro can help with:
// - Database schema design
// - RLS policy creation
// - Auth flow implementation
// - Query optimization
```

---

## Document Version

- **Version**: 2.0 (MVP Focused)
- **Last Updated**: January 17, 2027
- **Timeline**: 2-3 weeks development
- **Owner**: Product Team
- **Status**: Ready for Development
