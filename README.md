# CourtSight — site de prezentare

One-pager pentru motorul de căutare și monitorizare a dosarelor din instanțele României.
Next.js 16 (App Router, Turbopack) + Tailwind v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # verificare completă, inclusiv TypeScript
```

## Ce trebuie completat înainte de lansare

| Ce | Unde | De ce |
|---|---|---|
| Telefon și email reale | [`lib/contact.ts`](lib/contact.ts) | Acum sunt valori de umplutură |
| Domeniul final | `SITE_URL` din [`lib/contact.ts`](lib/contact.ts) | Intră în canonical, OG și sitemap |
| Fișierul cererilor | `CERERI_FISIER` în `.env.local` | Fără el, cererile ajung doar pe email (alerta Resend) |
| Adresa aplicației | `NEXT_PUBLIC_URL_APP` în `.env.local` (implicit `https://app.courtsight.ro`) | Unde duce butonul „Intră în cont" din bară, din meniul de telefon și din subsol. **Se citește la BUILD, nu la pornire** — Next.js inlinează variabilele `NEXT_PUBLIC_*` în bundle, deci după ce o schimbi trebuie `npm run build` din nou, nu doar restart |
| Textele legale | `app/termeni`, `app/confidentialitate`, `app/gdpr` | Sunt schițe. Trebuie redactate de un avocat |
| Ștergerea paginii `/brand` | [`app/brand`](app/brand) | Pagină internă de verificare a identității |

## Reguli de design

Pagina principală, bara de sus și subsolul urmează **direcția D „Sinteză”** din pachetul de
design (decembrie 2026). Culorile sunt definite într-un singur loc, blocul `@theme` din
[`app/globals.css`](app/globals.css). Stilurile direcției D stau în
[`app/site-d.css`](app/site-d.css), sub clasa `.sd`, ca să nu atingă paginile legale, și
folosesc culorile prin `var(--color-*)`.

- **Lime-ul e accentul.** Apare pe acțiunea principală („Cere acces”) și pe semnalele din
  machete. O singură acțiune accentuată pe ecran.
- **Shaderul mărcii** („mesh drift”, [`components/site/mesh-drift.tsx`](components/site/mesh-drift.tsx))
  e același GLSL ca pe site-ul anterior: rețeta `brand` în erou și la final, `night` la
  securitate. Se oprește în afara ecranului; cu `prefers-reduced-motion` desenează un singur cadru.
- **Mișcarea e decor, nu conținut.** Cu mișcare redusă, secțiunile conduse de derulare stau
  întinse și tot textul e vizibil. Fără JavaScript, la fel.
- **Orice număr de dosar apare în mono** (`.mono` pe pagina principală, `.tnum` în rest).
- **Contrastul e măsurat, nu presupus.** Textul trece AA la text normal, inclusiv tonul „faint”
  de pe etichetele mici (de aceea e `#637470`, nu `#6B7C75` din design). Tonul „ghost” apare
  doar în machetele de produs, ascunse de cititoarele de ecran.

Tipografie: `Geist` pentru text și interfață, `Instrument Serif` pentru titlurile mari și
cuvântul italic din titluri (doar pe pagina principală, vezi
[`components/site/fonturi.ts`](components/site/fonturi.ts)), `Newsreader` pentru marcă și
titlurile paginilor legale, `Geist Mono` pentru numere de dosar. Toate acoperă diacriticele
românești, inclusiv formele vechi cu sedilă (`ş`, `ţ`) pe care ECRIS le amestecă cu cele corecte.

## Identitate

Marca e desenată în [`components/site/logo.tsx`](components/site/logo.tsx) — acolo e sursa de
adevăr pentru geometrie. Fișierele exportate stau în `public/brand/`, iar favicon-ul în `app/`.

`favicon.ico` conține **desene diferite pe dimensiuni**: la 16px doar slash-ul, la 32 și 48px cu
colțuri. Nu e o scalare — colțurile devin ilizibile sub 32px. Dacă modifici geometria mărcii,
regenerează setul, nu redimensiona fișierele.

Pagina `/brand` arată marca la toate dimensiunile de folosire și proba de diacritice.

## Formularul de acces timpuriu

Server Action în [`app/actions/early-access.ts`](app/actions/early-access.ts), validat cu zod,
cu un câmp-capcană pentru roboți. **Cererile se scriu într-un fișier pe server**
([`lib/cereri.ts`](lib/cereri.ts)): un rând JSON pe cerere (id, momentul primirii, momentul bifării
consimțământului — dovada GDPR — și câmpurile), adăugat la final, cu drepturi `0600`. Drumul vine din
`CERERI_FISIER` în `.env.local`; pe `courtsight-prod` e `/var/lib/courtsight-site/cereri.jsonl`, într-un
dosar al contului `courtsight` (`install -d -o courtsight -g courtsight -m 700 /var/lib/courtsight-site`).
Dosarul e în afara folderului site-ului, ca să nu se mute la deploy. Le citești cu
`sudo cat /var/lib/courtsight-site/cereri.jsonl`.

Până la 06.12.2026 cererile mergeau în Supabase-ul v1 de pe server (tabelul `early_access`), oprit la
trecerea pe v2; site-ul nu mai depinde de nicio bază de date.

A doua copie e emailul de alertă. Dacă fișierul nu merge, acțiunea așteaptă emailul și spune
„trimis” doar dacă a plecat; dacă nu merge niciunul, omul vede eroarea cu adresa de email, iar
câmpurile completate rămân în formular.

**Alerta pe email.** După fiecare cerere, [`lib/alerta-cerere.ts`](lib/alerta-cerere.ts)
trimite prin Resend un email cu numele, emailul, telefonul, organizația și interesul; „Reply” răspunde
direct omului. Pleacă după răspuns (`after()`), deci nu întârzie formularul, iar o eroare la
Resend nu pierde cererea, doar scrie în jurnalul serviciului. Variabile în `.env.local`:

| Variabilă | Implicit | |
|---|---|---|
| `RESEND_API_KEY` | — | aceeași cheie ca aplicația; fără ea, alerta nu pleacă |
| `ALERTA_CERERI_CATRE` | `contact@courtsight.ro` | destinatari, separați prin virgulă |
| `EMAIL_EXPEDITOR` | `CourtSight <alerte@courtsight.ro>` | domeniu verificat în Resend |

## Onestitatea conținutului

Site-ul descrie un produs care încă nu e gata, iar publicul e format din avocați. De aceea:

- **Zero testimoniale sau logo-uri de clienți.** Nu avem clienți. Locul lor e luat de banda cu
  sursele oficiale din care vin datele.
- **Zero statistici de piață inventate.** Secțiunea „Problema” folosește un singur exemplu
  ilustrativ: același nume scris în patru feluri (doar scrierile pe care căutarea le acoperă).
- **Machetele de produs au date ilustrative și o spun** (filmul din erou, pagina „Acum”,
  ecranele din „Funcționalități”). Ce e real acolo: formatul numărului de dosar și codurile
  instanțelor (`117` Tribunalul Cluj, `100` Tribunalul Maramureș, `233` Judecătoria Galați…);
  termenele cad în zile lucrătoare.
- **Secțiunea de securitate descrie produsul real** (aplicația v2): sursele, găzduirea în
  România (vezi `lib/legal/furnizori.ts`), rolurile din cabinet. Dacă se schimbă ceva acolo, se
  schimbă și aici.
- **Alerta pe termenul căii de atac e formulată ca „verifică", niciodată ca un calcul exact.**
  Data comunicării nu există în datele publice. Formularea apare identic în secțiunea de
  funcționalități, în FAQ și în schița de termeni.

Dacă adaugi conținut, păstrează regula: nicio afirmație pe care nu o poți susține.

## Imagini și video

Pagina principală nu mai folosește video: „filmul” din erou e HTML + WebGL
([`components/site/hero-film.tsx`](components/site/hero-film.tsx)), iar fundalurile sunt
shaderul mărcii. Singura fotografie e cea a echipei, `public/img/echipa.webp`.

Resursele generate de dinainte (fotografia de dosare, textura guilloche, bucla de cerneală,
videoul de prezentare de pe laptop) au ieșit din pagină odată cu direcția D și au fost scoase și
din `public/`. Originalele rămân în `assets-source/`, exclus din git, iar prompturile în
[`PROMPTS-IMAGINI.md`](PROMPTS-IMAGINI.md).
