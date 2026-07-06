# Batch 9 instrukcija

Dedi ant Batch 1–8 viršaus.

## GitHub
1. Išskleisk ZIP.
2. Įkelk visus failus į tą patį repo.
3. Kai klausia dėl tų pačių failų, rinkis overwrite / replace.

## Supabase
Vėliau reikės paleisti `COPY_THIS_IN_SUPABASE_BATCH_9.sql`.

## Pridėta
- AI medžiagų planavimo puslapis `/ai`.
- AI planas veikia be OpenAI rakto, per taisyklių logiką.
- AI užklausos saugomos DB.
- Admin AI įrankis produkto aprašymams `/admin/ai`.
- Email automatizacijų planas `/admin/email`.
- DB lentelės `ai_requests` ir `email_events`.

## Vėliau
Tikram AI reikės:
- OPENAI_API_KEY arba kito AI providerio rakto.
Email siuntimui:
- RESEND_API_KEY arba Gmail SMTP / SendGrid.
