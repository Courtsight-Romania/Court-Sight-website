import { Cta } from "@/components/site/cta";
import { Faq } from "@/components/site/faq";
import { Features } from "@/components/site/features";
import { instrumentExt, instrumentLatin } from "@/components/site/fonturi";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { How } from "@/components/site/how";
import { Nav } from "@/components/site/nav";
import { Problem } from "@/components/site/problem";
import { Reveal } from "@/components/site/reveal";
import { RevealObserver } from "@/components/site/reveal-observer";
import { Security } from "@/components/site/security";
import { Team } from "@/components/site/team";
import { Trust } from "@/components/site/trust";

/* Pagina principală, direcția D „Sinteză”. Ordinea secțiunilor e cea din
   brief: erou (cu filmul produsului) și produsul care se ridică, sursele,
   problema, funcționalitățile, cum funcționează, securitatea, echipa,
   întrebările și finalul cu formularul de cerere. */
export default function Home() {
  return (
    <div className={`sd sd-page ${instrumentLatin.variable} ${instrumentExt.variable}`}>
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <Nav home />
      <main id="top">
        <Hero />
        <Reveal />
        <Trust />
        <Problem />
        <Features />
        <How />
        <Security />
        <Team />
        <Faq />
        <Cta />
      </main>
      <Footer home />
      <RevealObserver />
    </div>
  );
}
