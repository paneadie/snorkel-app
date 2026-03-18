-- Run this in the Supabase SQL editor to set up the spots table

create table if not exists spots (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  lat         double precision not null,
  lng         double precision not null,
  region      text not null,
  country     text not null,
  types       text[] not null default '{}',
  difficulty  text not null default 'beginner'
              check (difficulty in ('beginner', 'intermediate', 'advanced')),
  image_url   text,
  created_at  timestamptz default now()
);

-- Enable Row Level Security (allow public read)
alter table spots enable row level security;

create policy "Public read access"
  on spots for select
  using (true);

-- Index for geo bounding box queries
create index if not exists spots_lat_lng on spots (lat, lng);
