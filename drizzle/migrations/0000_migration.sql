create table public.lead_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null default 'homepage',
  name text not null check (char_length(name) between 1 and 200),
  company text check (char_length(company) <= 200),
  email text not null check (char_length(email) between 3 and 320),
  phone text check (char_length(phone) <= 50),
  details text check (char_length(details) <= 5000)
);
alter table public.lead_submissions enable row level security;
grant insert on public.lead_submissions to anon, authenticated;
create policy "Anyone can submit a lead" on public.lead_submissions for insert to anon, authenticated with check (true);