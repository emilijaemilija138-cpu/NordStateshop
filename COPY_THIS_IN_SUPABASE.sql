-- NORDSTATE SAFE BATCH 1 SQL
-- Paleisk visą tekstą Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'customer' check (role in ('owner','admin','partner','customer')),
  company text,
  created_at timestamp with time zone default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  name text not null,
  category text,
  description text,
  price numeric not null default 0,
  b2b_price numeric default 0,
  stock integer default 0,
  image_url text,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  customer_email text,
  customer_phone text,
  total numeric default 0,
  payment_method text default 'bank',
  status text default 'new',
  created_at timestamp with time zone default now()
);

create table if not exists b2b_requests (
  id uuid primary key default gen_random_uuid(),
  company text,
  contact_name text,
  contact text,
  message text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

create table if not exists suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text,
  email text,
  website text,
  notes text,
  status text default 'new',
  created_at timestamp with time zone default now()
);

insert into products (sku,name,category,description,price,b2b_price,stock,is_active)
values
('NS-GR-10L','Giluminis gruntas 10L','Gruntai','Profesionalus gruntas sienoms, luboms ir fasadams.',18.90,15.50,120,true),
('NS-FOAM-PRO','Montavimo putos PRO','Putos','Putos langų, durų ir sandarinimo darbams.',3.20,2.45,500,true),
('NS-PNT-10L','Vidaus dažai 10L','Dažai','Matiniai dažai sienoms ir luboms.',24.50,20.00,80,true),
('NS-FIL-20KG','Lengvas glaistas 20kg','Glaistai','Glaistymo darbams, geras šlifavimas.',9.80,7.90,160,true)
on conflict (sku) do nothing;

alter table profiles enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table b2b_requests enable row level security;
alter table suppliers enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
    and role in ('owner','admin')
  );
$$;

drop policy if exists "public_read_active_products" on products;
create policy "public_read_active_products"
on products for select
to anon, authenticated
using (is_active = true or public.is_admin());

drop policy if exists "admin_manage_products" on products;
create policy "admin_manage_products"
on products for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public_create_orders" on orders;
create policy "public_create_orders"
on orders for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_read_orders" on orders;
create policy "admin_read_orders"
on orders for select
to authenticated
using (public.is_admin());

drop policy if exists "public_create_b2b_requests" on b2b_requests;
create policy "public_create_b2b_requests"
on b2b_requests for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_read_b2b_requests" on b2b_requests;
create policy "admin_read_b2b_requests"
on b2b_requests for select
to authenticated
using (public.is_admin());

drop policy if exists "admin_manage_suppliers" on suppliers;
create policy "admin_manage_suppliers"
on suppliers for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "own_profile_or_admin_read" on profiles;
create policy "own_profile_or_admin_read"
on profiles for select
to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists "admin_manage_profiles" on profiles;
create policy "admin_manage_profiles"
on profiles for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
