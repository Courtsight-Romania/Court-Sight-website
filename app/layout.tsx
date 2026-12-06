import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { CONTACT, SITE_URL } from "@/lib/contact";
import { FAQ } from "@/lib/faq";
import "./globals.css";

/* Newsreader: marca (CourtSight) și titlurile paginilor legale. Cu axa de
   mărime optică, ca în design: la 17px în bară și la sute de pixeli în
   semnătura din subsol, literele se desenează pentru mărimea lor.
   `latin-ext` NU e opțional: fără el, „ș”, „ț” și „ă” cad pe fontul de
   rezervă al sistemului.
   Fără preîncărcare: cu axa optică fișierele sunt mari (~130 KB latin,
   ~85 KB latin-ext), iar pe pagina principală Newsreader scrie doar
   „CourtSight”, deci browserul descarcă numai fișierul latin. Paginile legale
   îl cer și pe al doilea, pentru diacriticele din titluri. */
const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  preload: false,
  variable: "--font-newsreader",
  display: "swap",
});

/* Geist și Geist Mono vin din pachetul `geist` (aceleași fonturi ca în
   designul D, fișierele variabile complete, cu diacriticele românești). */

const TITLE = "CourtSight — urmărirea dosarelor și termenelor din instanțele României";
const DESCRIPTION =
  "Dosarele cabinetului urmărite zilnic în toate instanțele din țară: termene noi, mutate sau anulate, soluții, agenda de dimineață, calendar. Plus căutare națională după nume, fișa firmei cu insolvența și executările, dosare similare și legislație la zi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · CourtSight" },
  description: DESCRIPTION,
  applicationName: "CourtSight",
  keywords: [
    "dosare instanțe",
    "monitorizare dosare",
    "portal just",
    "ECRIS",
    "căutare dosar",
    "litigii România",
    "due diligence juridic",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: SITE_URL,
    siteName: "CourtSight",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#03120e",
  colorScheme: "dark light",
};

/* Date structurate. Întrebările vin din același fișier ca secțiunea vizibilă:
   dacă marcajul ar diferi de ce vede utilizatorul, Google îl tratează drept
   înșelător. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      /* Logoul din rezultatele Google: pătrat, peste 112px, pe fundal alb.
         Iconița din tab o ia Google din `app/icon.svg` / `favicon.ico`. */
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizatie`,
      name: "CourtSight",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-512.png`,
      email: CONTACT.email,
    },
    {
      "@type": "SoftwareApplication",
      name: "CourtSight",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: DESCRIPTION,
      url: SITE_URL,
      inLanguage: "ro-RO",
      audience: { "@type": "Audience", audienceType: "Case de avocatură, departamente juridice" },
      publisher: { "@id": `${SITE_URL}/#organizatie` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ro"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
