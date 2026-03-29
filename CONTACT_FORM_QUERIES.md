# Supabase Contact Form - Query & Integration Guide

## 📋 Table Structure

The `contact_submissions` table stores all form submissions with the following fields:

```
┌─────────────┬─────────────────┬─────────────────────────┐
│   Column    │      Type       │      Description        │
├─────────────┼─────────────────┼─────────────────────────┤
│ id          │ UUID (Primary)  │ Unique submission ID     │
│ name        │ VARCHAR(255)    │ Sender's full name      │
│ email       │ VARCHAR(255)    │ Sender's email address  │
│ phone       │ VARCHAR(20)     │ Sender's phone (opt)    │
│ company     │ VARCHAR(255)    │ Sender's company (opt)  │
│ subject     │ VARCHAR(255)    │ Inquiry subject         │
│ message     │ TEXT            │ Full message content    │
│ status      │ VARCHAR(50)     │ new/read/resolved       │
│ created_at  │ TIMESTAMP       │ When submitted          │
│ updated_at  │ TIMESTAMP       │ Last update time        │
└─────────────┴─────────────────┴─────────────────────────┘
```

## 🔧 Setup Instructions

### Step 1: Execute the SQL Query

1. Open Supabase Dashboard
2. Go to **SQL Editor**
3. Click **New Query**
4. Copy the entire content from `src/database/contact_submissions.sql`
5. Paste it into the SQL editor
6. Click **Run** button

This will create:
- ✅ `contact_submissions` table
- ✅ 3 performance indexes
- ✅ Row Level Security (RLS) policies
- ✅ `recent_submissions` view
- ✅ Auto-update trigger for `updated_at`

### Step 2: Verify Table Creation

Run this query to confirm:
```sql
SELECT * FROM contact_submissions LIMIT 1;
```

You should see an empty table (0 rows) with all columns visible.

## 💾 How Data is Saved

### Method 1: Automatic (Using Contact Form)

When a user submits the contact form, the `submitContactForm()` function automatically:

```typescript
// File: src/lib/contactService.ts
export const submitContactForm = async (data: ContactSubmission) => {
  const { data: result, error } = await supabase
    .from('contact_submissions')
    .insert([
      {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        subject: data.subject,
        message: data.message,
        created_at: new Date(),
        status: 'new'
      }
    ])
    .select();
};
```

### Method 2: Direct SQL Insert (Manual)

```sql
INSERT INTO contact_submissions (
  name,
  email,
  phone,
  company,
  subject,
  message
)
VALUES (
  'John Doe',
  'john@example.com',
  '+1 (555) 123-4567',
  'Acme Corp',
  'Website Redesign',
  'We need a complete website redesign for our business.'
);
```

## 🔍 Query Examples

### Get All Submissions
```sql
SELECT * FROM contact_submissions 
ORDER BY created_at DESC;
```

### Get Only NEW Submissions
```sql
SELECT * FROM contact_submissions 
WHERE status = 'new' 
ORDER BY created_at DESC;
```

### Get Submissions from Last 7 Days
```sql
SELECT * FROM contact_submissions 
WHERE created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;
```

### Search by Email
```sql
SELECT * FROM contact_submissions 
WHERE email = 'user@example.com'
ORDER BY created_at DESC;
```

### Search by Subject
```sql
SELECT * FROM contact_submissions 
WHERE subject ILIKE '%web%'
ORDER BY created_at DESC;
```

### Count Submissions by Status
```sql
SELECT 
  status,
  COUNT(*) as count
FROM contact_submissions
GROUP BY status;
```

### Get Statistics
```sql
SELECT
  COUNT(*) as total_submissions,
  COUNT(CASE WHEN status = 'new' THEN 1 END) as new_submissions,
  COUNT(CASE WHEN status = 'read' THEN 1 END) as read_submissions,
  COUNT(CASE WHEN status = 'resolved' THEN 1 END) as resolved_submissions
FROM contact_submissions;
```

## 📊 Update Queries

### Mark as Read
```sql
UPDATE contact_submissions 
SET status = 'read' 
WHERE id = 'your-submission-id';
```

### Mark as Resolved
```sql
UPDATE contact_submissions 
SET status = 'resolved',
    updated_at = NOW()
WHERE id = 'your-submission-id';
```

### Update Multiple Submissions
```sql
UPDATE contact_submissions 
SET status = 'read'
WHERE created_at < NOW() - INTERVAL '1 day'
AND status = 'new';
```

## 🗑️ Delete Queries

### Delete Single Submission
```sql
DELETE FROM contact_submissions 
WHERE id = 'your-submission-id';
```

### Delete Old Submissions (90+ days)
```sql
DELETE FROM contact_submissions 
WHERE created_at < NOW() - INTERVAL '90 days';
```

### Delete by Email
```sql
DELETE FROM contact_submissions 
WHERE email = 'spam@example.com';
```

## 🔐 Row Level Security (RLS)

The SQL setup includes these RLS policies:

| Policy | Effect | Who |
|--------|--------|-----|
| `Allow public insert` | Anyone can submit | Public users |
| `Allow authenticated read` | Authenticated users can view all | Logged-in admins |
| `Allow authenticated update` | Authenticated users can update status | Logged-in admins |
| `Allow authenticated delete` | Authenticated users can delete | Logged-in admins |

### Disable RLS (Not Recommended for Production)
```sql
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
```

## 📈 Using Views

### View Recent Submissions (Last 30 Days)
```sql
SELECT * FROM recent_submissions;
```

This view is automatically maintained and shows only submissions from the last 30 days.

## 🎯 Common Tasks

### Get Unread Messages from Today
```sql
SELECT 
  id,
  name,
  email,
  subject,
  created_at
FROM contact_submissions
WHERE status = 'new'
AND DATE(created_at) = TODAY()
ORDER BY created_at DESC;
```

### Find High-Priority Inquiries
```sql
SELECT * FROM contact_submissions
WHERE (subject ILIKE '%urgent%' 
   OR subject ILIKE '%asap%'
   OR message ILIKE '%urgent%')
AND status = 'new'
ORDER BY created_at DESC;
```

### Get Company Inquiries
```sql
SELECT 
  company,
  COUNT(*) as inquiry_count,
  MAX(created_at) as last_inquiry
FROM contact_submissions
WHERE company IS NOT NULL
GROUP BY company
ORDER BY inquiry_count DESC;
```

### Export Recent Submissions
```sql
SELECT 
  name,
  email,
  phone,
  company,
  subject,
  message,
  status,
  created_at
FROM contact_submissions
WHERE created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;
```

## 🚀 JavaScript/TypeScript Usage

### Using the Service (Recommended)

```typescript
import { 
  submitContactForm,
  getContactSubmissions,
  updateSubmissionStatus
} from '@/lib/contactService';

// Submit form
await submitContactForm({
  name: 'Jane Doe',
  email: 'jane@example.com',
  phone: '+1 (555) 987-6543',
  company: 'Tech Solutions',
  subject: 'Mobile App Development',
  message: 'We need a mobile app developed...'
});

// Get all submissions
const submissions = await getContactSubmissions();

// Update status
await updateSubmissionStatus(submissionId, 'resolved');
```

### Direct Supabase Query

```typescript
import { supabase } from '@/lib/supabase';

// Insert new submission
const { data, error } = await supabase
  .from('contact_submissions')
  .insert({
    name: 'John Doe',
    email: 'john@example.com',
    subject: 'Web Development',
    message: 'Your message here...'
  });

// Fetch submissions
const { data: submissions } = await supabase
  .from('contact_submissions')
  .select('*')
  .eq('status', 'new')
  .order('created_at', { ascending: false });

// Update status
await supabase
  .from('contact_submissions')
  .update({ status: 'read' })
  .eq('id', submissionId);
```

## ✅ Verification Checklist

- [ ] SQL query executed in Supabase SQL Editor
- [ ] Table `contact_submissions` created
- [ ] RLS policies added
- [ ] Indexes created
- [ ] View `recent_submissions` created
- [ ] Trigger for `updated_at` created
- [ ] `.env` has correct Supabase credentials
- [ ] Contact form works and saves data
- [ ] Data visible in Supabase Dashboard

## 🐛 Troubleshooting

### "Table does not exist"
- Re-run the SQL query from `src/database/contact_submissions.sql`
- Check if table name is exactly `contact_submissions`

### "Permission denied"
- Verify RLS policies are correctly set
- Check your Supabase auth credentials
- Ensure you're using the correct anon key

### "Data not saving"
- Check browser console for API errors
- Verify `.env` variables are correct
- Ensure table columns match the form fields
- Check RLS INSERT policy is enabled

### "Query timeout"
- On large datasets, add pagination:
```sql
SELECT * FROM contact_submissions 
LIMIT 50 
OFFSET 0;
```

## 📞 Support

For issues:
1. Check [Supabase Docs](https://supabase.com/docs)
2. Review error messages in browser console
3. Test queries in Supabase SQL Editor first
4. Verify RLS policies and permissions
