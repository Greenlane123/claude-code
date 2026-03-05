-- Create table for password reset requests
create table if not exists public.password_reset_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  token text not null unique,
  expires_at timestamp with time zone not null,
  used boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.password_reset_requests enable row level security;

-- Users can only see their own reset requests
create policy "password_reset_requests_select_own"
  on public.password_reset_requests for select
  using (auth.uid() = user_id);

-- Users can insert their own reset requests
create policy "password_reset_requests_insert_own"
  on public.password_reset_requests for insert
  with check (auth.uid() = user_id);

-- Users can update their own reset requests
create policy "password_reset_requests_update_own"
  on public.password_reset_requests for update
  using (auth.uid() = user_id);
