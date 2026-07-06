-- NORDSTATE BATCH 5 MIGRATION
-- Klientų paskyros: profilio papildymas ir vartotojų istorijos prieigos.

alter table profiles add column if not exists phone text;
alter table profiles add column if not exists address text;
alter table profiles add column if not exists city text;

-- Papildomi RLS leidimai klientams matyti savo užsakymus pagal email.
drop policy if exists "customers_read_own_orders" on orders;
create policy "customers_read_own_orders"
on orders for select
to authenticated
using (
  customer_email = auth.jwt() ->> 'email'
  or public.is_admin()
);

drop policy if exists "customers_read_own_b2b_requests" on b2b_requests;
create policy "customers_read_own_b2b_requests"
on b2b_requests for select
to authenticated
using (
  contact ilike '%' || (auth.jwt() ->> 'email') || '%'
  or public.is_admin()
);
