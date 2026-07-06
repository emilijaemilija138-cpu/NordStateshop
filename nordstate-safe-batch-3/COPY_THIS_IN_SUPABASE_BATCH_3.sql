-- NORDSTATE BATCH 3 MIGRATION
-- Paleisk po Batch 1 SQL. Šita migracija tik prideda laukus ir kategorijų lentelę.

alter table products add column if not exists ean text;
alter table products add column if not exists brand text;
alter table products add column if not exists min_order_qty integer default 1;
alter table products add column if not exists is_featured boolean default false;
alter table products add column if not exists is_sale boolean default false;

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text unique,
  description text,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

insert into categories (name, slug, description, is_active)
values
('Dažai', 'dazai', 'Vidaus ir lauko dažai', true),
('Gruntai', 'gruntai', 'Giluminiai, sukibimo ir universalūs gruntai', true),
('Glaistai', 'glaistai', 'Vidaus ir lauko glaistai', true),
('Putos', 'putos', 'Montavimo putos ir sandarinimo produktai', true),
('Mediena', 'mediena', 'Medienos apsauga ir restauracija', true),
('Tvirtinimas', 'tvirtinimas', 'Varžtai, ankeriai ir tvirtinimo detalės', true),
('Įrankiai', 'irankiai', 'Profesionalūs įrankiai', true),
('Chemija', 'chemija', 'Silikonai, hermetikai ir valikliai', true)
on conflict (name) do nothing;

alter table categories enable row level security;

drop policy if exists "public_read_active_categories" on categories;
create policy "public_read_active_categories"
on categories for select
to anon, authenticated
using (is_active = true or public.is_admin());

drop policy if exists "admin_manage_categories" on categories;
create policy "admin_manage_categories"
on categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

update products set brand = 'NordState PRO' where brand is null;
update products set min_order_qty = 1 where min_order_qty is null;
