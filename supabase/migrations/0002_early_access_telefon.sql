-- Numărul de telefon în cererile de pe site (03.11.2026).
--
-- Opțional: cine lasă doar emailul trece în continuare. Se rulează pe baza de
-- pe courtsight-prod ÎNAINTE de a publica site-ul cu câmpul nou: altfel
-- PostgREST respinge insertul pentru o coloană necunoscută și formularul
-- dă eroare la toată lumea.
--
-- După `alter table`, PostgREST își reîncarcă schema la notificarea de mai jos.

alter table public.early_access add column if not exists telefon text;

comment on column public.early_access.telefon is
  'Telefonul lăsat în formular, opțional. Așa cum l-a scris omul, doar curățat de spații la capete.';

notify pgrst, 'reload schema';
