# Batch 8 instrukcija

Dedi ant Batch 1–7 viršaus.

## GitHub
1. Išskleisk ZIP.
2. Įkelk visus failus į tą patį repo.
3. Kai klausia dėl tų pačių failų, rinkis overwrite / replace.

## Supabase
Vėliau reikės paleisti `COPY_THIS_IN_SUPABASE_BATCH_8.sql`.

## Paysera
Šitas etapas palaiko Paysera bankinį pavedimą.

Vercel env vėliau pridėk:
- NEXT_PUBLIC_PAYSERA_IBAN
- NEXT_PUBLIC_COMPANY_NAME
- NEXT_PUBLIC_COMPANY_CODE
- NEXT_PUBLIC_COMPANY_VAT
- NEXT_PUBLIC_COMPANY_ADDRESS

Tikram Paysera Checkout reikės:
- projectid
- sign_password
- server-side callback
Tai bus atskiras batch.
