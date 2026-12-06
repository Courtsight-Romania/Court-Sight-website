import type { CSSProperties } from "react";
import { HowFx } from "@/components/site/how-fx";
import { SLAB_Y } from "@/components/site/how-slabs";
import { Mark } from "@/components/site/logo";
import { Ic } from "@/components/site/sd-icons";
import { Split } from "@/components/site/split";

/* „Cum funcționează”: trei plăci de sticlă care coboară și se așază una peste
   alta pe măsură ce derulezi, cu legenda din stânga care deschide pasul
   curent. Pe telefon și cu mișcare redusă, plăcile stau așezate și toți pașii
   sunt deschiși. Plăcile sunt decor (aria-hidden): legenda spune totul. */

const PASI = [
  { n: "01", t: "Cauți", p: "Un număr de dosar sau un nume, în toate instanțele din țară." },
  {
    n: "02",
    t: "Urmărești",
    p: "Un clic pe „Urmărește”. Din acel moment îl verificăm automat, mai des când se apropie termenul.",
  },
  {
    n: "03",
    t: "Afli",
    p: "Email sau notificare push la termen nou, soluție sau cale de atac, iar termenele intră în calendar.",
  },
];

/* Randate în poziția finală; JavaScript le aduce aici din derulare. */
const slab = (i: number) => ({ "--y": `${SLAB_Y[i]}px`, "--o": 1 }) as CSSProperties;

export function How() {
  return (
    <section className="how" id="cum" data-nav="light">
      <div className="how-sticky">
        <div className="wrap how-in">
          <div className="how-copy">
            <p className="idx rv">
              <span className="mono">04</span>Cum funcționează
            </p>
            <Split className="h2">
              Trei pași, o <em className="it">singură</em> dată.
            </Split>
            <ol className="legend">
              {PASI.map((p, i) => (
                <li className={i === 0 ? "lg on" : "lg"} data-k={i} key={p.n}>
                  <button type="button">
                    <span className="mono">{p.n}</span>
                    {p.t}
                    <i aria-hidden="true" />
                  </button>
                  <p>{p.p}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="stack" aria-hidden="true">
            <div className="slab sl0" style={slab(0)}>
              <div className="face">
                <span className="sl-k mono">01 · Cauți</span>
                <div className="sl-bar">
                  <Ic name="search" />
                  <span className="mono">4521/3/2024</span>
                </div>
                <div className="sl-res">
                  <b className="mono">4521/3/2024</b>
                  <span>Tribunalul București · Fond</span>
                </div>
              </div>
            </div>
            <div className="slab sl1" style={slab(1)}>
              <div className="face">
                <span className="sl-k mono">02 · Urmărești</span>
                <span className="sl-watch">
                  <Ic name="check" />
                  Urmărit
                </span>
                <span className="sl-sub">verificat azi, 07:00</span>
              </div>
            </div>
            <div className="slab sl2" style={slab(2)}>
              <div className="face">
                <span className="sl-k mono">03 · Afli</span>
                <div className="sl-push">
                  <span className="pm">
                    <Mark className="mk" />
                  </span>
                  <div>
                    <b>Termen nou</b>
                    <span>10 nov. 2026, 09:00</span>
                  </div>
                </div>
                <div className="sl-cal">
                  <i>9</i>
                  <i className="hit">10</i>
                  <i>11</i>
                  <i>12</i>
                </div>
              </div>
            </div>
            <div className="stack-shadow" />
          </div>
        </div>
      </div>
      <HowFx />
    </section>
  );
}
