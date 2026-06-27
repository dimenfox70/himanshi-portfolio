-- =====================================================================
-- Case-study fields: dedicated client_name + duration columns.
-- (Challenge, Solution, Results, Features, Tech Stack, and Business
--  Outcomes live in the existing `case_study` jsonb — no DDL needed.)
-- =====================================================================

alter table projects add column if not exists client_name text;
alter table projects add column if not exists duration text;
