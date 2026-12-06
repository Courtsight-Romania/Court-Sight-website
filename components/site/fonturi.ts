import localFont from "next/font/local";

/* Instrument Serif — serifa de afiș a direcției D (titlul din erou, titlurile
   de la securitate și de la final, cuvântul italic din titluri).

   Se încarcă DOAR pe pagina principală (fișierul e importat de app/page.tsx),
   ca paginile legale să nu preîncarce un font pe care nu-l folosesc.

   Fișierele vin din pachetul de design (Fontsource, OFL-1.1), împărțite ca
   acolo în `latin` și `latin-ext`. next/font/local nu știe să pună
   `unicode-range` diferit pe fișiere din același apel, așa că sunt două
   familii: textul cere întâi familia latină, iar literele pe care ea nu le
   are (ș, ț, ă, î, â) cad pe a doua. Fără `adjustFontFallback`: fontul de
   rezervă generat de Next ar acoperi și diacriticele și le-ar lua înaintea
   familiei `latin-ext`. Lanțul complet e în site-d.css (.sd-page, --serif). */

/* Opțiunile încărcătorului de fonturi trebuie să fie valori literale (Next le
   citește la compilare), de aceea intervalele unicode sunt scrise direct mai jos,
   identice cu cele din assets/shared/fonts.css. */

export const instrumentLatin = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-latin",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

export const instrumentExt = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-ext-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-ext-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-ext",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
    },
  ],
});
