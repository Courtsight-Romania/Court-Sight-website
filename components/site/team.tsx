import Image from "next/image";
import type { CSSProperties } from "react";
import { Split } from "@/components/site/split";

/* Cine suntem.
 *
 * Pe o piață unde produsul atinge date personale din dosare, „cine e în spate”
 * nu e vanitate, e o întrebare de încredere. Fotografia e cea reală a echipei;
 * fără portrete inventate și fără titluri de tipul „co-fondator & CTO” la o
 * echipă de trei oameni care fac de toate. Rolurile sunt cele reale, așa cum
 * apar în fluxurile din wiki. */

const OAMENI = [
  {
    nume: "Horațiu Barabas",
    rol: "Partea juridică",
    detaliu: "Cum se citește un dosar, ce înseamnă termenele, ce nu avem voie să promitem.",
  },
  {
    nume: "Codrea Dragoș",
    rol: "Produs și interfață",
    detaliu: "Site-ul, aplicația și drumul omului prin ele, de la căutare la alertă.",
  },
  {
    nume: "Dragoș Sabău",
    rol: "Motorul și infrastructura",
    detaliu: "Căutarea în toate instanțele, sincronizarea zilnică, serverele.",
  },
];

export function Team() {
  return (
    <section className="team" id="echipa" data-nav="light">
      <div className="wrap">
        <div className="team-head">
          <p className="idx rv">
            <span className="mono">06</span>Echipa
          </p>
          <Split className="h2">
            Oamenii din spatele <em className="it">produsului.</em>
          </Split>
          <p className="lead rv">
            Dezvoltăm CourtSight la Cluj-Napoca. Cadrul juridic, produsul și infrastructura sunt în
            responsabilitatea directă a celor trei.
          </p>
        </div>
        <figure className="team-photo rv">
          <div>
            <Image
              src="/img/echipa.webp"
              alt="Cei trei membri ai echipei CourtSight, la o masă cu priveliște peste Cluj-Napoca."
              width={1800}
              height={1350}
              sizes="(min-width: 1280px) 1160px, (min-width: 861px) calc(100vw - 80px), calc(100vw - 44px)"
            />
          </div>
          <figcaption>Cluj-Napoca, septembrie 2026.</figcaption>
        </figure>
        <ul className="people">
          {OAMENI.map((om, i) => (
            <li className="person rv" style={{ "--d": i } as CSSProperties} key={om.nume}>
              <b>{om.nume}</b>
              <span className="mono role">{om.rol}</span>
              <p>{om.detaliu}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
