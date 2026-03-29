-- ============================================
-- QUICK REFERENCE: CONTACT FORM QUERIES
-- ============================================

-- ✅ SETUP: Run this first (from contact_submissions.sql)
-- Copy and paste src/database/contact_submissions.sql into Supabase SQL Editor
-- This creates the table, indexes, and RLS policies

-- ============================================
-- 📝 INSERT (Save Contact Form Submission)
-- ============================================

-- Save new contact submission
INSERT INTO contact_submissions (name, email, phone, company, subject, message)
VALUES (
  'John Doe',
  'john@example.com',
  '+1 (555) 123-4567',
  'Acme Corp',
  'Web Development Project',
  'We are interested in developing a new web application for our business.'
);

-- ============================================
-- 🔍 SELECT (Read Contact Submissions)
-- ============================================

-- Get all submissions (newest first)
SELECT * FROM contact_submissions ORDER BY created_at DESC;

-- Get only new submissions
SELECT * FROM contact_submissions WHERE status = 'new' ORDER BY created_at DESC;

-- Get all unresolved submissions
SELECT * FROM contact_submissions WHERE status IN ('new', 'read') ORDER BY created_at DESC;

-- Get submissions from last 7 days
SELECT * FROM contact_submissions WHERE created_at >= NOW() - INTERVAL '7 days' ORDER BY created_at DESC;

-- Get submissions from specific person
SELECT * FROM contact_submissions WHERE email = 'john@example.com' ORDER BY created_at DESC;

-- Get inquiry count by status
SELECT status, COUNT(*) as count FROM contact_submissions GROUP BY status;

-- Get total statistics
SELECT 
  COUNT(*) as total,
  COUNT(CASE WHEN status = 'new' THEN 1 END) as new,
  COUNT(CASE WHEN status = 'read' THEN 1 END) as read,
  COUNT(CASE WHEN status = 'resolved' THEN 1 END) as resolved
FROM contact_submissions;

-- Get most recent 10 submissions with key info
SELECT id, name, email, subject, status, created_at 
FROM contact_submissions 
ORDER BY created_at DESC 
LIMIT 10;

-- ============================================
-- ✏️ UPDATE (Modify Status or Data)
-- ============================================

-- Mark submission as read
UPDATE contact_submissions 
SET status = 'read' 
WHERE id = 'your-submission-id-here';

-- Mark submission as resolved
UPDATE contact_submissions 
SET status = 'resolved' 
WHERE id = 'your-submission-id-here';

-- Mark all new submissions from yesterday as read
UPDATE contact_submissions 
SET status = 'read'
WHERE status = 'new' 
AND DATE(created_at) = YESTERDAY();

-- ============================================
-- 🗑️ DELETE (Remove Submissions)
-- ============================================

-- Delete specific submission
DELETE FROM contact_submissions 
WHERE id = 'your-submission-id-here';

-- Delete submissions older than 90 days
DELETE FROM contact_submissions 
WHERE created_at < NOW() - INTERVAL '90 days';

-- Delete spam from email address
DELETE FROM contact_submissions 
WHERE email LIKE '%spam%@example.com';

-- ============================================
-- 📊 REPORTING QUERIES
-- ============================================

-- Get daily submission count (last 30 days)
SELECT 
  DATE(created_at) as date,
  COUNT(*) as submissions
FROM contact_submissions
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Get submissions by subject category
SELECT 
  subject,
  COUNT(*) as count
FROM contact_submissions
GROUP BY subject
ORDER BY count DESC;

-- Get most active contact email
SELECT 
  email,
  COUNT(*) as submission_count
FROM contact_submissions
GROUP BY email
ORDER BY submission_count DESC
LIMIT 1;

-- Get inquiries by company
SELECT 
  company,
  COUNT(*) as count
FROM contact_submissions
WHERE company IS NOT NULL
GROUP BY company
ORDER BY count DESC;

-- ============================================
-- 🔎 SEARCH QUERIES
-- ============================================

-- Search by keyword in message
SELECT * FROM contact_submissions 
WHERE message ILIKE '%keyword%'
ORDER BY created_at DESC;

-- Find urgent inquiries
SELECT * FROM contact_submissions 
WHERE (subject ILIKE '%urgent%' OR message ILIKE '%urgent%')
AND status = 'new'
ORDER BY created_at DESC;

-- Find service inquiries
SELECT * FROM contact_submissions
WHERE subject ILIKE '%service%' OR subject ILIKE '%support%'
ORDER BY created_at DESC;

-- ============================================
-- 👁️ VIEW QUERIES (Pre-built views)
-- ============================================

-- Get recent submissions (last 30 days)
SELECT * FROM recent_submissions ORDER BY created_at DESC;

-- ============================================
-- 🛡️ SECURITY COMMANDS
-- ============================================

-- Check RLS status (should show "on")
SELECT schemaname, tablename, rowsecurity FROM pg_tables 
WHERE tablename = 'contact_submissions';

-- List all RLS policies
SELECT schemaname, tablename, policyname FROM pg_policies 
WHERE tablename = 'contact_submissions';

-- ============================================
-- 📊 EXPORT/BACKUP QUERIES
-- ============================================

-- Export all submissions as CSV (copy to spreadsheet)
SELECT name, email, phone, company, subject, message, status, created_at
FROM contact_submissions
ORDER BY created_at DESC;

-- Export new submissions from this week
SELECT name, email, phone, company, subject, created_at
FROM contact_submissions
WHERE status = 'new'
AND created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;

-- ============================================
-- 🔧 MAINTENANCE QUERIES
-- ============================================

-- Check table size
SELECT 
  pg_size_pretty(pg_total_relation_size('contact_submissions')) as table_size;

-- Refresh indexes (optimize)
REINDEX TABLE contact_submissions;

-- Clear old records (keep only last 6 months)
DELETE FROM contact_submissions 
WHERE created_at < NOW() - INTERVAL '6 months'
AND status = 'resolved';

-- ============================================
-- 📋 NOTES
-- ============================================

-- Replace 'your-submission-id-here' with actual UUID
-- To find UUID: SELECT id FROM contact_submissions LIMIT 1;

-- Valid status values: 'new', 'read', 'resolved'

-- ILIKE = Case insensitive search
-- LIKE = Case sensitive search

-- NOW() = Current timestamp
-- Intervals: INTERVAL '1 day', '7 days', '30 days', '90 days', '6 months'

-- For more examples, see CONTACT_FORM_QUERIES.md
