-- Rwanda Youth Idea Develop Hub — Supabase Schema
-- Run in Supabase SQL Editor after creating your project.

create extension if not exists "uuid-ossp";

-- Profiles & roles
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'visitor' check (role in ('visitor', 'admin')),
  display_name text,
  created_at timestamptz default now()
);

-- Projects
create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  category text,
  status text default 'active',
  image_url text,
  project_url text,
  domain text,
  metadata jsonb default '{}',
  follower_count int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Project follows
create table if not exists project_follows (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  visitor_id text not null,
  created_at timestamptz default now(),
  unique(project_id, visitor_id)
);

-- Ecosystem follows
create table if not exists ecosystem_follows (
  id uuid primary key default uuid_generate_v4(),
  visitor_id text not null unique,
  created_at timestamptz default now()
);

-- Media
create table if not exists media_items (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  media_type text not null check (media_type in ('image', 'video', 'document', 'pdf', 'audio')),
  file_url text not null,
  file_size bigint,
  created_at timestamptz default now()
);

-- Background slides
create table if not exists background_slides (
  id uuid primary key default uuid_generate_v4(),
  image_url text not null,
  caption text,
  sort_order int default 0,
  active boolean default true,
  created_at timestamptz default now()
);

-- Conversations & messages
create table if not exists conversations (
  id uuid primary key default uuid_generate_v4(),
  visitor_id text not null,
  display_name text not null,
  pinned boolean default false,
  archived boolean default false,
  last_message_at timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid references conversations(id) on delete cascade,
  sender_type text not null check (sender_type in ('visitor', 'admin', 'ai')),
  content text,
  attachment_url text,
  reactions jsonb default '[]',
  created_at timestamptz default now()
);

-- Feedback
create table if not exists feedback (
  id uuid primary key default uuid_generate_v4(),
  username text not null,
  content text not null,
  rating int check (rating >= 1 and rating <= 5),
  created_at timestamptz default now()
);

-- Visitor analytics
create table if not exists visitor_analytics (
  id uuid primary key default uuid_generate_v4(),
  session_id text not null,
  device_type text,
  browser text,
  country text,
  screen_size text,
  operating_system text,
  referral_source text,
  page_path text,
  visited_at timestamptz default now()
);

-- AI chat history (optional persistence)
create table if not exists ai_sessions (
  id uuid primary key default uuid_generate_v4(),
  visitor_id text,
  thinking_mode text,
  messages jsonb default '[]',
  created_at timestamptz default now()
);

-- RLS
alter table profiles enable row level security;
alter table projects enable row level security;
alter table project_follows enable row level security;
alter table ecosystem_follows enable row level security;
alter table media_items enable row level security;
alter table background_slides enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;
alter table feedback enable row level security;
alter table visitor_analytics enable row level security;

-- Public read policies
create policy "Public read projects" on projects for select using (true);
create policy "Public read media" on media_items for select using (true);
create policy "Public read slides" on background_slides for select using (active = true);
create policy "Public insert feedback" on feedback for insert with check (true);
create policy "Public read feedback" on feedback for select using (true);
create policy "Public insert analytics" on visitor_analytics for insert with check (true);
create policy "Public insert follows" on project_follows for insert with check (true);
create policy "Public read follows" on project_follows for select using (true);
create policy "Public insert ecosystem follow" on ecosystem_follows for insert with check (true);

-- Admin policies (service role or authenticated admin)
create policy "Admin all projects" on projects for all using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create policy "Admin all media" on media_items for all using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create policy "Admin all slides" on background_slides for all using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create policy "Admin messages" on messages for all using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create policy "Admin conversations" on conversations for all using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create policy "Admin read analytics" on visitor_analytics for select using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

-- Storage buckets (create in Supabase Dashboard):
-- media-uploads (public read, admin write)
-- background-slides (public read, admin write)
-- message-attachments (authenticated)

-- Realtime
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table conversations;
