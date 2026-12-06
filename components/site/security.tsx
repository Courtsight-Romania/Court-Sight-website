import Link from "next/link";
import type { CSSProperties } from "react";
import { MeshDrift } from "@/components/site/mesh-drift";
import { Ic, type IconName } from "@/components/site/sd-icons";
import { Split } from "@/components/site/split";

/* Securitate și date, pe shaderul „night”.
 *
 * Fiecare rând e verificat față de produs (aplicația v2) și de paginile
 * legale ale site-ului:
 *  - sursele: portalul (ECRIS), ÎCCJ, ReJust, ONRC — aceleași ca în banda de
 *    surse; termenul căii de atac nu se calculează (vezi FAQ);
 *  - găzduirea: serverul și copiile de siguranță sunt în România
 *    (lib/legal/furnizori.ts);
 *  - DPA și retenția: aceleași formulări ca în FAQ;
 *  - „Cine vede ce”: într-un cabinet, toți membrii văd dosarele cabinetului
 *    („Ale mele / Tot cabinetul” e doar un filtru); rolurile sunt proprietar,
 *    administrator, avocat și contabilitate, iar echipa (invitații, roluri,
 *    dezactivare) o gestionează doar proprietarul și administratorii. */

const ITEMS: { icon: IconName; t: string; p: string }[] = [
  {
    icon: "doc",
    t: "Date publice oficiale",
    p: "Citim ce publică sursele oficiale: portalul instanțelor (ECRIS), ÎCCJ, ReJust și Registrul Comerțului. Nu calculăm termenul căii de atac în locul tău.",
  },
  {
    icon: "globe",
    t: "Găzduire în România",
    p: "Aplicația, baza de date și copiile de siguranță stau pe servere din România, în Uniunea Europeană.",
  },
  {
    icon: "shield",
    t: "GDPR și DPA",
    p: "Semnăm un acord de prelucrare a datelor (DPA) cu fiecare client.",
  },
  {
    icon: "clock",
    t: "Retenție scurtă",
    p: "Rezultatele de căutare neselectate nu rămân la noi: conțin date despre terți.",
  },
  {
    icon: "keys",
    t: "Cine vede ce",
    p: "Colegii din cabinet văd aceleași dosare. Doar proprietarul și administratorii invită colegi, le dau rolul (avocat, administrator sau contabilitate) și le pot dezactiva contul.",
  },
];

export function Security() {
  return (
    <section className="security" id="securitate" data-nav="dark">
      <MeshDrift className="sec-stage" preset="night" startAt={6}>
        <div className="sec-glow" />
        <div className="grain" />
      </MeshDrift>
      <div className="wrap sec-in">
        <div className="sec-copy">
          <p className="idx on-dark rv">
            <span className="mono">05</span>Securitate și date
          </p>
          <Split className="serif sec-h">Datele cabinetului rămân ale cabinetului.</Split>
          <p className="sec-lead rv">
            Folosim surse publice oficiale, iar totul e construit în jurul dosarelor pe care le
            urmărești efectiv, nu al colectării nediscriminate.
          </p>
          <Link className="btn-line rv" style={{ "--d": 1 } as CSSProperties} href="/confidentialitate">
            Politica de confidențialitate
          </Link>
        </div>
        <ul className="sec-list">
          {ITEMS.map((it, i) => (
            <li className="rv" style={{ "--d": i } as CSSProperties} key={it.t}>
              <Ic name={it.icon} />
              <div>
                <b>{it.t}</b>
                <p>{it.p}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
