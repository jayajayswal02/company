# Supabase Setup Guide for Contact Form

This guide will help you set up Supabase to store contact form submissions from your TechCorp website.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in with your account
3. Click "New Project"
4. Fill in the project details:
   - **Project Name**: techcorp-website (or your preferred name)
   - **Database Password**: Create a strong password
   - **Region**: Select the region closest to your users
5. Click "Create new project" and wait for it to initialize

## Step 2: Get Your Credentials

1. After the project is created, go to **Settings → API**
2. Copy the following values:
   - **Project URL**: This is your `VITE_SUPABASE_URL`
   - **anon public**: This is your `VITE_SUPABASE_ANON_KEY`
3. Update your `.env` file with these values:

```env
VITE_SUPABASE_URL=https://rfgnmoytgpynethrkwxs.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_0_KdJntU0_WTKwMk__1EKw_LsoS4-2s
```

## Step 3: Create the Database Table

1. In Supabase dashboard, go to **SQL Editor**
2. Create a new query and paste this SQL:

```sql
-- Create contact_submissions table
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'read', 'resolved')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX contact_submissions_email_idx ON contact_submissions(email);
CREATE INDEX contact_submissions_status_idx ON contact_submissions(status);
CREATE INDEX contact_submissions_created_at_idx ON contact_submissions(created_at DESC);

-- Add comments
COMMENT ON TABLE contact_submissions IS 'Stores all contact form submissions from the website';
COMMENT ON COLUMN contact_submissions.status IS 'Status of the inquiry: new, read, or resolved';
```

3. Click "Run" to execute the query

## Step 4: Set Row Level Security (RLS)

1. In Supabase dashboard, go to **Authentication → Policies**
2. Select the `contact_submissions` table
3. Click "New Policy"
4. Create an INSERT policy:
   - **Policy Name**: Allow public insert
   - **Target roles**: Select "All roles"
   - **Permission**: INSERT
   - **With check**: Leave blank or add your logic
   - Click "Review" → "Save policy"

```sql
-- OR use this SQL directly:
CREATE POLICY "Allow public insert" ON contact_submissions
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to read all" ON contact_submissions
FOR SELECT
USING (auth.role() = 'authenticated');
```

## Step 5: Test the Connection

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Go to the Contact page on your website
3. Fill out and submit the contact form
4. Check the Supabase dashboard:
   - Go to **Table Editor**
   - Select `contact_submissions` table
   - You should see your submission!

## Usage in Your Code

### Submit a Contact Form

```typescript
import { submitContactForm } from '@/lib/contactService';

// In your component
const handleSubmit = async (formData) => {
  try {
    await submitContactForm({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      subject: formData.subject,
      message: formData.message
    });
    // Success!
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Retrieve All Submissions (Admin)

```typescript
import { getContactSubmissions } from '@/lib/contactService';

const submissions = await getContactSubmissions();
console.log(submissions);
```

### Update Submission Status

```typescript
import { updateSubmissionStatus } from '@/lib/contactService';

await updateSubmissionStatus(submissionId, 'read');
```

### Delete a Submission

```typescript
import { deleteContactSubmission } from '@/lib/contactService';

await deleteContactSubmission(submissionId);
```

## Available API Functions

All functions are in `src/lib/contactService.ts`:

| Function | Description |
|----------|-------------|
| `submitContactForm(data)` | Submit a new contact form |
| `getContactSubmissions()` | Get all submissions |
| `updateSubmissionStatus(id, status)` | Update submission status |
| `deleteContactSubmission(id)` | Delete a submission |

## Troubleshooting

### "Missing Supabase URL or Anon Key"
- Ensure `.env` file has correct values
- Restart the dev server after updating `.env`

### "Error submitting contact form"
- Check browser console for detailed errors
- Verify RLS policies are set correctly
- Check table name is exactly `contact_submissions`

### CORS Issues
- Ensure you're using the correct Supabase URL and key
- In Supabase dashboard, go to **Settings → API** and verify your allowed URLs

## Security Tips

1. **Never expose your JWT secret key** - Only use the `anon` key in frontend
2. **Use RLS policies** - Control who can read/write data
3. **Validate all inputs** on the backend
4. **Enable 2FA** on your Supabase account
5. **Keep `.env.local` in `.gitignore`**

## Next Steps

1. Set up email notifications when new submissions arrive
2. Create an admin dashboard to manage submissions
3. Add spam filtering and validation
4. Set up automated email responses to submissions

For more information, visit [Supabase Documentation](https://supabase.com/docs)
