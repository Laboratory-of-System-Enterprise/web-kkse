-- Jalankan script ini di Supabase SQL Editor (Project -> SQL Editor -> New Query)
-- untuk menyiapkan tabel konten landing page dan pesan kemitraan LSE.

create table if not exists public.landing_config (
  id text primary key default 'default',
  config jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id text primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'PENDING' check (status in ('PENDING', 'REVIEWED')),
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

alter table public.landing_config enable row level security;
alter table public.inquiries enable row level security;

-- Server Next.js menggunakan SUPABASE_SERVICE_ROLE_KEY sehingga melewati RLS dengan aman.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.landing_config to service_role;
grant select, insert, update, delete on table public.inquiries to service_role;

-- Policy di bawah opsional jika suatu saat membaca config publik via anon key:
grant select on table public.landing_config to anon, authenticated;
drop policy if exists "Public can read landing config" on public.landing_config;
create policy "Public can read landing config"
  on public.landing_config
  for select
  using (true);
