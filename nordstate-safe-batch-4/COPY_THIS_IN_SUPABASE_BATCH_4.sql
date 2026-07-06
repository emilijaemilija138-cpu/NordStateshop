-- NORDSTATE BATCH 4 MIGRATION
-- Partnerių sistema: anketos, klientai, pasiūlymai ir pasiūlymų eilutės.

create table if not exists partner_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text,
  phone text,
  city text,
  activity text,
  message text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

create table if not exists partner_clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text,
  phone text,
  company text,
  notes text,
  created_at timestamp with time zone default now()
);

create table if not exists partner_quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  client_name text,
  client_contact text,
  project_name text,
  total_cost numeric default 0,
  total_client_price numeric default 0,
  profit numeric default 0,
  margin_percent numeric default 20,
  status text default 'draft',
  created_at timestamp with time zone default now()
);

create table if not exists partner_quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid references partner_quotes(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name text,
  sku text,
  quantity integer default 1,
  unit_cost numeric default 0,
  unit_client_price numeric default 0,
  created_at timestamp with time zone default now()
);

alter table partner_applications enable row level security;
alter table partner_clients enable row level security;
alter table partner_quotes enable row level security;
alter table partner_quote_items enable row level security;

drop policy if exists "public_create_partner_applications" on partner_applications;
create policy "public_create_partner_applications"
on partner_applications for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_manage_partner_applications" on partner_applications;
create policy "admin_manage_partner_applications"
on partner_applications for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "authenticated_manage_partner_clients" on partner_clients;
create policy "authenticated_manage_partner_clients"
on partner_clients for all
to authenticated
using (user_id = auth.uid() or user_id is null or public.is_admin())
with check (user_id = auth.uid() or user_id is null or public.is_admin());

drop policy if exists "authenticated_manage_partner_quotes" on partner_quotes;
create policy "authenticated_manage_partner_quotes"
on partner_quotes for all
to authenticated
using (user_id = auth.uid() or user_id is null or public.is_admin())
with check (user_id = auth.uid() or user_id is null or public.is_admin());

drop policy if exists "authenticated_manage_partner_quote_items" on partner_quote_items;
create policy "authenticated_manage_partner_quote_items"
on partner_quote_items for all
to authenticated
using (public.is_admin() or exists (
  select 1 from partner_quotes
  where partner_quotes.id = partner_quote_items.quote_id
  and (partner_quotes.user_id = auth.uid() or partner_quotes.user_id is null)
))
with check (public.is_admin() or exists (
  select 1 from partner_quotes
  where partner_quotes.id = partner_quote_items.quote_id
  and (partner_quotes.user_id = auth.uid() or partner_quotes.user_id is null)
));
