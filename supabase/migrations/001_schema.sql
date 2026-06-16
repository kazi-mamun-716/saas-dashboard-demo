-- ============================================================
-- Supabase Schema — SaaS Dashboard
-- ============================================================
-- Run this SQL in your Supabase SQL Editor to create the tables.
-- Go to: https://supabase.com → SQL Editor → New query
-- ============================================================

-- ===== Notifications Table =====
CREATE TABLE IF NOT EXISTS public.notifications (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  type          TEXT NOT NULL CHECK (type IN ('invoice', 'team_invite', 'team_join', 'plan_change')),
  title         TEXT NOT NULL,
  message       TEXT NOT NULL DEFAULT '',
  email_sent    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_read       BOOLEAN NOT NULL DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Allow all operations from the server (service role)
CREATE POLICY "Service role can do everything"
  ON public.notifications
  FOR ALL
  USING (true);

-- ===== User Settings Table =====
CREATE TABLE IF NOT EXISTS public.user_settings (
  id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id             TEXT NOT NULL UNIQUE,
  bio                 TEXT NOT NULL DEFAULT '',
  email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
  push_notifications  BOOLEAN NOT NULL DEFAULT FALSE,
  weekly_digest       BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

-- Allow all operations from the server (service role)
CREATE POLICY "Service role can do everything"
  ON public.user_settings
  FOR ALL
  USING (true);
