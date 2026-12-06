import type { CSSProperties } from "react";
import { Ic } from "@/components/site/sd-icons";
import { Split } from "@/components/site/split";

/* Problema, spusă o singură dată, cu un singur exemplu precis: aceeași
   persoană scrisă în patru feluri. Scrierile sunt cele pe care căutarea le
   acoperă cu adevărat: ș cu virgulă și ş cu sedilă (potrivirea compară fără
   diacritice), fără diacritice și ordinea inversă a numelui (aplicația caută
   și „Prenume Nume”). Exemplul e ilustrativ. */

const VARIANTE = [
  { t: "Ștefănescu Maria", n: "ș cu virgulă" },
  { t: "Ştefănescu Maria", n: "ş cu sedilă" },
  { t: "Stefanescu Maria", n: "fără diacritice" },
  { t: "Maria Ștefănescu", n: "ordine inversă" },
];

export function Problem() {
  return (
    <section className="problem" data-nav="light">
      <div className="wrap problem-in">
        <p className="idx rv">
          <span className="mono">02</span>Problema
        </p>
        <Split className="h2">
          Sute de dosare. Un singur portal.{" "}
          <span className="dim">
            Verificate <em className="it">de&nbsp;mână,</em> unul câte unul.
          </span>
        </Split>
        <div className="problem-grid">
          <p className="lead rv">
            Un termen mutat peste noapte nu trimite niciun email. Iar „zero rezultate” pe portal nu
            înseamnă zero dosare — de multe ori, numele a fost scris altfel.
          </p>
          <div
            className="cmp rv"
            data-go=""
            style={{ "--d": 1 } as CSSProperties}
            role="img"
            aria-label="Exemplu ilustrativ: căutarea exactă pe portal după „Ștefănescu Maria” dă 0 rezultate; CourtSight caută toate scrierile numelui și găsește 3 dosare."
          >
            <div className="cmp-card portal" aria-hidden="true">
              <p className="cmp-k mono">Portal · căutare exactă</p>
              <p className="cmp-q">Ștefănescu Maria</p>
              <p className="cmp-r">0 rezultate</p>
            </div>
            <div className="cmp-card cs" aria-hidden="true">
              <p className="cmp-k mono">CourtSight · toate scrierile</p>
              <ul className="variants">
                {VARIANTE.map((v, i) => (
                  <li key={v.t} style={{ "--i": i } as CSSProperties}>
                    {v.t}
                    <small>{v.n}</small>
                  </li>
                ))}
              </ul>
              <p className="cmp-r found">
                <Ic name="check" />
                <span>3 dosare găsite</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
