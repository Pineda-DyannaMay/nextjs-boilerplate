# Supabase Database Setup

## Quick Start

### 1. Run the Schema in Supabase

1. Go to your Supabase project: https://nxlbsfqqhuegjjtfuxkd.supabase.co
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `schema.sql` and paste it into the editor
5. Click **Run** (or press Ctrl+Enter)

### 2. Verify the Setup

After running the schema, verify:

1. **Table Created**: Go to **Table Editor** → You should see the `books` table
2. **RLS Enabled**: The table should show a shield icon indicating RLS is active
3. **Policies Active**: Go to **Authentication** → **Policies** → You should see 4 policies for the `books` table

## Schema Overview

### Books Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key, auto-generated |
| `user_id` | UUID | Foreign key to auth.users, ensures data isolation |
| `title` | TEXT | Book title (required) |
| `author` | TEXT | Book author (required) |
| `status` | TEXT | One of: `want_to_read`, `reading`, `finished` |
| `cover_url` | TEXT | Optional URL to book cover image |
| `notes` | TEXT | Personal notes (max 500 characters) |
| `rating` | INTEGER | 1-5 stars (only for finished books) |
| `progress` | INTEGER | Reading progress 0-100% |
| `created_at` | TIMESTAMPTZ | Auto-set on insert |
| `updated_at` | TIMESTAMPTZ | Auto-updated on every change |

### Constraints

- `status` must be one of: `want_to_read`, `reading`, `finished`
- `rating` must be between 1 and 5 (nullable)
- `progress` must be between 0 and 100
- `notes` limited to 500 characters
- `user_id` cascades on delete (if user is deleted, their books are too)

### Indexes

- `idx_books_user_id`: Fast lookup of user's books
- `idx_books_status`: Fast filtering by reading status
- `idx_books_created_at`: Fast sorting by date added

### Row Level Security (RLS)

All queries are automatically filtered by user:
- Users can only SELECT their own books
- Users can only INSERT books with their own user_id
- Users can only UPDATE their own books
- Users can only DELETE their own books

## Testing the Setup

You can test the setup with these queries in the SQL Editor:

```sql
-- Insert a test book (will automatically use your auth.uid())
INSERT INTO books (user_id, title, author, status, progress)
VALUES (auth.uid(), 'Test Book', 'Test Author', 'want_to_read', 0);

-- View your books
SELECT * FROM books;

-- Update a book's status
UPDATE books 
SET status = 'reading', progress = 25
WHERE title = 'Test Book';

-- Delete the test book
DELETE FROM books WHERE title = 'Test Book';
```

## Troubleshooting

### Error: "new row violates row-level security policy"
- Make sure you're authenticated (logged in)
- Verify the `user_id` matches your authenticated user's ID

### Error: "permission denied for table books"
- Check that the grants at the end of schema.sql ran successfully
- Ensure you're using the authenticated role (not anon for writes)

### Table already exists error
- The schema uses `IF NOT EXISTS` clauses, so it's safe to rerun
- Policies are dropped and recreated, so updates are safe too

## Next Steps

After setting up the database:
1. Create a user account in your app (or via Supabase Auth UI)
2. Start adding books through your React app
3. All data will be automatically secured per user via RLS
