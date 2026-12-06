import type { CSSProperties } from "react";

/* Banda de încredere: în loc de logo-uri de clienți, sursele oficiale din
   care vin datele. Fiecare e folosită efectiv de aplicație: portalul pentru
   dosare, ÎCCJ pentru decizii (legislație), ReJust pentru dosarele similare,
   ONRC pentru fișa firmei. */

const SOURCES = [
  { name: "Portalul instanțelor", note: "ECRIS · portal.just.ro" },
  { name: "Înalta Curte de Casație și Justiție", note: "ÎCCJ" },
  { name: "ReJust", note: "jurisprudență motivată" },
  { name: "Registrul Comerțului", note: "ONRC" },
];

export function Trust() {
  return (
    <section className="trust" id="surse" data-nav="light">
      <div className="wrap trust-in">
        <p className="idx rv">
          <span className="mono">01</span>Date din surse publice oficiale
        </p>
        <ul className="sources">
          {SOURCES.map((s, i) => (
            <li className="rv" style={{ "--d": i + 1 } as CSSProperties} key={s.name}>
              <b>{s.name}</b>
              <span className="mono">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
