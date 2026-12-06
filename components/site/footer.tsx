import Link from "next/link";
import { BigMark } from "@/components/site/big-mark";
import { Logo } from "@/components/site/logo";
import { COMPANY, companyRegistration } from "@/lib/company";
import { APP_URL, CONTACT } from "@/lib/contact";

/* Subsolul direcției D, pe toate paginile: marca, două coloane de linkuri,
   rândul de identificare a furnizorului (cerut de Legea 365/2002 și verificat
   de Google) și semnătura mare „CourtSight” pe toată lățimea. */
export function Footer({ home = false }: { home?: boolean }) {
  const h = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <div className="sd">
      <footer className="foot" data-nav="light">
        <div className="wrap foot-top">
          <div className="foot-about">
            <Link className="lockup" href={home ? "#top" : "/"} aria-label="CourtSight, acasă">
              <Logo />
            </Link>
            <p>
              Urmărirea dosarelor, a termenelor și a firmelor din instanțele României, pe date publice
              oficiale.
            </p>
            <p className="muted">Nu constituie consultanță juridică.</p>
          </div>
          <nav className="foot-col" aria-label="Produs">
            <p className="mono">Produs</p>
            <Link href={h("functionalitati")}>Funcționalități</Link>
            <Link href={h("surse")}>Surse de date</Link>
            <Link href={h("securitate")}>Securitate</Link>
            <Link href={h("intrebari")}>Întrebări frecvente</Link>
            <a href={APP_URL}>Intră în cont</a>
          </nav>
          <nav className="foot-col" aria-label="Legal">
            <p className="mono">Legal</p>
            <Link href="/termeni">Termeni și condiții</Link>
            <Link href="/confidentialitate">Politica de confidențialitate</Link>
            <Link href="/gdpr">GDPR</Link>
            <Link href="/en/privacy">Privacy (English)</Link>
          </nav>
        </div>
        <div className="wrap foot-legal">
          <div>
            <span>
              © {new Date().getFullYear()} {COMPANY.name}. Toate drepturile rezervate.
            </span>
            <small>
              {COMPANY.address} · {companyRegistration("ro")}
            </small>
          </div>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <BigMark />
      </footer>
    </div>
  );
}
