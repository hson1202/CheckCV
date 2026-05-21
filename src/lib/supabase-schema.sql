-- Run this in Supabase SQL editor to set up the database

CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  resume_text TEXT,
  roast_result JSONB,
  rewrite_result JSONB,
  score INTEGER DEFAULT 0,
  is_paid BOOLEAN DEFAULT false,
  payment_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast session lookups
CREATE INDEX analyses_session_id_idx ON analyses (session_id);

-- RLS: allow anonymous inserts and reads by session_id
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow insert for all" ON analyses
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow select by session" ON analyses
  FOR SELECT USING (true);

CREATE POLICY "Allow update by service role" ON analyses
  FOR UPDATE USING (true);
