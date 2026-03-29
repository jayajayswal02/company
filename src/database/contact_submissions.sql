-- ============================================
-- SUPABASE SQL QUERIES FOR CONTACT FORM
-- ============================================

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'read', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS contact_submissions_email_idx ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS contact_submissions_status_idx ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON contact_submissions(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow public (anyone) to INSERT new contact submissions
CREATE POLICY "Allow public insert contact submissions"
ON contact_submissions
FOR INSERT
WITH CHECK (true);

-- Policy 2: Allow authenticated users to SELECT all submissions
CREATE POLICY "Allow authenticated users to read submissions"
ON contact_submissions
FOR SELECT
USING (auth.role() = 'authenticated');

-- Policy 3: Allow authenticated users to UPDATE submission status
CREATE POLICY "Allow authenticated users to update submissions"
ON contact_submissions
FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Policy 4: Allow authenticated users to DELETE submissions
CREATE POLICY "Allow authenticated users to delete submissions"
ON contact_submissions
FOR DELETE
USING (auth.role() = 'authenticated');

-- Add table comments
COMMENT ON TABLE contact_submissions IS 'Stores all contact form submissions from the TechCorp website';
COMMENT ON COLUMN contact_submissions.id IS 'Unique identifier for each submission';
COMMENT ON COLUMN contact_submissions.name IS 'Full name of the person submitting the form';
COMMENT ON COLUMN contact_submissions.email IS 'Email address of the applicant';
COMMENT ON COLUMN contact_submissions.phone IS 'Phone number (optional)';
COMMENT ON COLUMN contact_submissions.company IS 'Company name (optional)';
COMMENT ON COLUMN contact_submissions.subject IS 'Subject of the inquiry';
COMMENT ON COLUMN contact_submissions.message IS 'Detailed message from the user';
COMMENT ON COLUMN contact_submissions.status IS 'Status of the inquiry: new, read, or resolved';
COMMENT ON COLUMN contact_submissions.created_at IS 'Timestamp when submission was created';
COMMENT ON COLUMN contact_submissions.updated_at IS 'Timestamp when submission was last updated';

-- ============================================
-- SAMPLE QUERIES FOR OPERATIONS
-- ============================================

-- INSERT a new contact submission
-- INSERT INTO contact_submissions (name, email, phone, company, subject, message)
-- VALUES (
--   'John Doe',
--   'john@example.com',
--   '+1 (555) 123-4567',
--   'Acme Corp',
--   'Web Development Project',
--   'We are interested in developing a new web application...'
-- );

-- SELECT all submissions ordered by newest first
-- SELECT * FROM contact_submissions ORDER BY created_at DESC;

-- SELECT all NEW submissions
-- SELECT * FROM contact_submissions WHERE status = 'new' ORDER BY created_at DESC;

-- SELECT submissions from specific email
-- SELECT * FROM contact_submissions WHERE email = 'john@example.com';

-- SELECT total count of submissions
-- SELECT COUNT(*) as total_submissions FROM contact_submissions;

-- SELECT count by status
-- SELECT status, COUNT(*) as count FROM contact_submissions GROUP BY status;

-- UPDATE submission status to 'read'
-- UPDATE contact_submissions SET status = 'read', updated_at = NOW() WHERE id = 'uuid-here';

-- DELETE old submissions (older than 90 days)
-- DELETE FROM contact_submissions WHERE created_at < NOW() - INTERVAL '90 days';

-- ============================================
-- CREATE A VIEW FOR RECENT SUBMISSIONS
-- ============================================

CREATE OR REPLACE VIEW recent_submissions AS
SELECT 
  id,
  name,
  email,
  phone,
  company,
  subject,
  message,
  status,
  created_at,
  updated_at
FROM contact_submissions
WHERE created_at >= NOW() - INTERVAL '30 days'
ORDER BY created_at DESC;

-- ============================================
-- CREATE A FUNCTION TO UPDATE updated_at TIMESTAMP
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON contact_submissions;
CREATE TRIGGER update_contact_submissions_updated_at
BEFORE UPDATE ON contact_submissions
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
