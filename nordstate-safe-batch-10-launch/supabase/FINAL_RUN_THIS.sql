-- NORDSTATE FINAL SQL
-- Paleisk visą šitą failą Supabase SQL Editor.
-- Jei kai kurios lentelės jau sukurtos, failas saugiai papildys trūkstamus laukus.

create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'customer' check (role in ('owner','admin','partner','customer')),
  company text,
  phone text,
  address text,
  city text,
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

alter table products add column if not exists ean text;
alter table products add column if not exists brand text;
alter table products add column if not exists min_order_qty integer default 1;
alter table products add column if not exists is_featured boolean default false;
alter table products add column if not exists is_sale boolean default false;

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

alter table orders add column if not exists payment_status text default 'unpaid';
alter table orders add column if not exists invoice_number text;
alter table orders add column if not exists company_name text;
alter table orders add column if not exists company_code text;
alter table orders add column if not exists vat_code text;
alter table orders add column if not exists billing_address text;
alter table orders add column if not exists delivery_address text;
alter table orders add column if not exists notes text;

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name text,
  sku text,
  quantity integer default 1,
  unit_price numeric default 0,
  line_total numeric default 0,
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

alter table suppliers add column if not exists phone text;
alter table suppliers add column if not exists contact_person text;
alter table suppliers add column if not exists product_categories text;
alter table suppliers add column if not exists moq text;
alter table suppliers add column if not exists private_label boolean default false;
alter table suppliers add column if not exists shipping_terms text;
alter table suppliers add column if not exists payment_terms text;

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text unique,
  description text,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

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

create table if not exists product_views (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default now()
);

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

insert into products (sku,name,category,description,price,b2b_price,stock,is_active,brand,min_order_qty,is_featured,is_sale)
values
('NS-GR-10L','Giluminis gruntas 10L','Gruntai','Profesionalus gruntas sienoms, luboms ir fasadams.',18.90,15.50,120,true,'NordState PRO',1,true,false),
('NS-FOAM-PRO','Montavimo putos PRO','Putos','Putos langų, durų ir sandarinimo darbams.',3.20,2.45,500,true,'NordState PRO',12,true,true),
('NS-PNT-10L','Vidaus dažai 10L','Dažai','Matiniai dažai sienoms ir luboms.',24.50,20.00,80,true,'NordState PRO',1,true,false),
('NS-FIL-20KG','Lengvas glaistas 20kg','Glaistai','Glaistymo darbams, geras šlifavimas.',9.80,7.90,160,true,'NordState PRO',1,false,false)
on conflict (sku) do nothing;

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

alter table profiles enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table b2b_requests enable row level security;
alter table suppliers enable row level security;
alter table categories enable row level security;
alter table partner_applications enable row level security;
alter table partner_clients enable row level security;
alter table partner_quotes enable row level security;
alter table partner_quote_items enable row level security;
alter table supplier_contacts enable row level security;
alter table supplier_offers enable row level security;
alter table product_views enable row level security;
alter table ai_requests enable row level security;
alter table email_events enable row level security;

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

drop policy if exists "customers_read_own_orders" on orders;
create policy "customers_read_own_orders"
on orders for select
to authenticated
using (customer_email = auth.jwt() ->> 'email' or public.is_admin());

drop policy if exists "public_create_order_items" on order_items;
create policy "public_create_order_items"
on order_items for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_read_order_items" on order_items;
create policy "admin_read_order_items"
on order_items for select
to authenticated
using (public.is_admin() or exists (
  select 1 from orders
  where orders.id = order_items.order_id
  and orders.customer_email = auth.jwt() ->> 'email'
));

drop policy if exists "admin_manage_order_items" on order_items;
create policy "admin_manage_order_items"
on order_items for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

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

drop policy if exists "customers_read_own_b2b_requests" on b2b_requests;
create policy "customers_read_own_b2b_requests"
on b2b_requests for select
to authenticated
using (contact ilike '%' || (auth.jwt() ->> 'email') || '%' or public.is_admin());

drop policy if exists "admin_manage_suppliers" on suppliers;
create policy "admin_manage_suppliers"
on suppliers for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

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

drop policy if exists "public_create_product_views" on product_views;
create policy "public_create_product_views"
on product_views for insert
to anon, authenticated
with check (true);

drop policy if exists "admin_read_product_views" on product_views;
create policy "admin_read_product_views"
on product_views for select
to authenticated
using (public.is_admin());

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

-- Po admin user sukūrimo Supabase Authentication skiltyje paleisk:
-- insert into profiles (id,email,role,full_name)
-- select id,email,'owner','Aurimas'
-- from auth.users
-- where email = 'TAVO_EMAILAS';
