-- NORDSTATE BATCH 7 MIGRATION
-- Tiekėjų CRM išplėtimas: papildomi laukai, kontaktai, tiekėjų pasiūlymai.

alter table suppliers add column if not exists phone text;
alter table suppliers add column if not exists contact_person text;
alter table suppliers add column if not exists product_categories text;
alter table suppliers add column if not exists moq text;
alter table suppliers add column if not exists private_label boolean default false;
alter table suppliers add column if not exists shipping_terms text;
alter table suppliers add column if not exists payment_terms text;

create table if not exists supplier_contacts (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid references suppliers(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  position text,
  notes text,
  created_at timestamp with time zone default now()
);

create table if not exists supplier_offers (
  id uuid primary key default gen_random_uuid(),
  supplier_name text not null,
  contact text,
  country text,
  categories text,
  message text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

alter table supplier_contacts enable row level security;
alter table supplier_offers enable row level security;

drop policy if exists "admin_manage_supplier_contacts" on supplier_contacts;
create policy "admin_manage_supplier_contacts"
on supplier_contacts for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public_create_supplier_offers" on supplier_offers;
create policy "public_create_supplier_offers"
on supplier_offers for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_manage_supplier_offers" on supplier_offers;
create policy "admin_manage_supplier_offers"
on supplier_offers for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
