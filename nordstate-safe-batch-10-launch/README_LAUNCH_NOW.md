# NORDSTATE PALEIDIMAS

Po šito Batch 10 jau galima paleidinėti.

## 1. GitHub
Įkelk Batch 10 failus ant viršaus į tą patį repo.
Kai klausia overwrite / replace – rinkis replace.

## 2. Supabase SQL
Supabase → SQL Editor → New query.

Atidaryk failą:
`COPY_THIS_FINAL_SQL.sql`

Nukopijuok VISKĄ ir spausk Run.

## 3. Supabase admin user
Supabase → Authentication → Users → Add user.

Sukurk savo email + password.

Tada SQL Editor paleisk:

```sql
insert into profiles (id,email,role,full_name)
select id,email,'owner','Aurimas'
from auth.users
where email = 'TAVO_EMAILAS';
```

## 4. Vercel env
Vercel → Project → Settings → Environment Variables.

Būtini:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

Papildomi:
NEXT_PUBLIC_SITE_EMAIL
NEXT_PUBLIC_SITE_NAME
NEXT_PUBLIC_COMPANY_NAME
NEXT_PUBLIC_COMPANY_CODE
NEXT_PUBLIC_COMPANY_VAT
NEXT_PUBLIC_COMPANY_ADDRESS
NEXT_PUBLIC_PAYSERA_IBAN

## 5. Deploy
Vercel → Deploy.

## 6. Patikrink
- /
- /products
- /cart
- /checkout
- /request
- /partner
- /ai
- /login
- /admin

## Svarbu
Tikras Paysera Checkout dar neprijungtas, nes reikia projectid ir sign_password.
Dabar veikia Paysera bankinis pavedimas per IBAN.
