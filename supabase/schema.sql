-- Brandfluenz database schema
-- Run this in your Supabase SQL Editor to create the required tables.

-- Drop old table if migrating
-- drop table if exists creator_waitlist;

create table if not exists creator_waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  referral_code text not null unique,
  referred_by text,
  created_at timestamptz not null default now()
);

create table if not exists brand_interest (
  id bigint generated always as identity primary key,
  name text not null,
  company text not null,
  email text not null,
  website text,
  collaboration_type text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table creator_waitlist enable row level security;
alter table brand_interest enable row level security;

-- Allow anonymous inserts
create policy "Allow anonymous insert" on creator_waitlist
  for insert with check (true);

create policy "Allow anonymous select count" on creator_waitlist
  for select using (true);

create policy "Allow anonymous insert" on brand_interest
  for insert with check (true);
