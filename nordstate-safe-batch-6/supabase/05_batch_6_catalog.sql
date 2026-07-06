-- NORDSTATE BATCH 6 MIGRATION
-- Katalogo plėtra: produktų peržiūrų bazė ateičiai.

create table if not exists product_views (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default now()
);

alter table product_views enable row level security;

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
