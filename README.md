# NordState Safe Batch 1

Šitas paketas yra pirmas stabilus platformos blokas.

## Kas yra viduje
- Next.js projektas Vercel paleidimui
- Supabase duomenų bazės schema
- Viešas katalogas
- B2B užklausa
- Checkout / užsakymo forma
- Admin login
- Admin produktų valdymas
- Admin užsakymų peržiūra
- Admin B2B užklausų peržiūra
- Tiekėjų CRM
- RLS saugumas

## 1. Supabase
Atidaryk `COPY_THIS_IN_SUPABASE.sql`, nukopijuok viską ir paleisk Supabase SQL Editor.

## 2. Sukurk admin vartotoją
Supabase → Authentication → Users → Add user.

Tada SQL Editor paleisk šitą, pakeitęs email:

insert into profiles (id,email,role,full_name)
select id,email,'owner','Aurimas'
from auth.users
where email = 'TAVO_EMAILAS';

## 3. Vercel
Kelk visą projektą į GitHub, tada Vercel → Add New Project.

Environment variables:
NEXT_PUBLIC_SUPABASE_URL=https://gkxtdfvsekpdsjemqlfe.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_rb1taTH0_VyfIlLiS-9Arw_W9aBkXmH

## 4. Toliau
Batch 2 galima pridėti:
- krepšelį
- partnerių maržų sistemą
- PDF pasiūlymą
- klientų paskyras
- email pranešimus
