-- NORDSTATE BATCH 9 MIGRATION
-- AI ir email automatizacijos bazė.

create table if not exists ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  type text not null,
  input text,
  output text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

create table if not exists email_events (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  recipient text,
  subject text,
  payload text,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

alter table ai_requests enable row level security;
alter table email_events enable row level security;

drop policy if exists "public_create_ai_requests" on ai_requests;
create policy "public_create_ai_requests"
on ai_requests for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_read_ai_requests" on ai_requests;
create policy "admin_read_ai_requests"
on ai_requests for select
to authenticated
using (public.is_admin());

drop policy if exists "admin_manage_email_events" on email_events;
create policy "admin_manage_email_events"
on email_events for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
