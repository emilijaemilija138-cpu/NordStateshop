-- NORDSTATE BATCH 8 MIGRATION
-- Užsakymų eilutės, sąskaitos/proforma, Paysera bankinio pavedimo statusai.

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

alter table order_items enable row level security;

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
