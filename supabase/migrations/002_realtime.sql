-- ============================================================
-- Supabase Realtime — Enable Real-Time Notifications
-- ============================================================
-- Run this SQL in your Supabase SQL Editor AFTER running 001_schema.sql
-- to enable real-time subscriptions on the notifications table.
--
-- When a new notification is inserted, all connected clients
-- receive the update instantly via WebSocket.
-- ============================================================

-- Enable Realtime publication for the notifications table
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Ensure the table has replica identity (required for UPDATE/DELETE events)
-- For INSERT-only subscriptions, this is optional but good practice
ALTER TABLE public.notifications REPLICA IDENTITY FULL;
