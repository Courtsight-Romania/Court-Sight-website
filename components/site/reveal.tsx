"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/site/logo";
import { Ic } from "@/components/site/sd-icons";

/* A doua jumătate a eroului: pagina „Acum” a aplicației se ridică dintr-o
 * înclinare de 26°, se îndreaptă și se lărgește până umple ecranul; apoi intră
 * panoul de detaliu al unui dosar cu zi de conflict.
 *
 * Totul e condus de derulare și se scrie direct pe elemente (transform,
 * clase), fără stare React la fiecare cadru. Pe telefon și cu mișcare redusă,
 * macheta stă dreaptă, cu panoul vizibil.
 *
 * Machetă cu date ilustrative (nume, dosare, termene inventate, în formatul
 * real al numerelor de dosar). */

type Row = { pill: string; tone?: "lime"; nr: string; info: string; t: string; fresh?: boolean };

const CHANGES: Row[] = [
  { pill: "Termen nou", tone: "lime", nr: "4521/3/2024", info: "10 nov. 2026, 09:00 · C6 civil", t: "06:41" },
  { pill: "Soluție", nr: "38001/3/2017", info: "Amână cauza · Trib. București", t: "ieri" },
  { pill: "Cale de atac", nr: "1287/117/2023", info: "Apel declarat · Tribunalul Cluj", t: "ieri" },
];
const FRESH: Row = {
  pill: "Termen nou",
  tone: "lime",
  nr: "2009/233/2025",
  info: "11 nov. 2026, 09:30 · Judecătoria Galați",
  t: "acum",
  fresh: true,
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function Reveal() {
  const secRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [fed, setFed] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const reveal = secRef.current!;
    const frame = frameRef.current!;
    const mob = window.matchMedia("(max-width:860px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let fedOnce = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    /* Un termen nou „sosește” în ultimele modificări, iar contorul crește. */
    const feed = () => {
      if (fedOnce) return;
      fedOnce = true;
      timers.push(
        setTimeout(() => {
          setFed(true);
          setBump(true);
          timers.push(setTimeout(() => setBump(false), 420));
        }, rm.matches ? 0 : 500),
      );
    };
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const r = reveal.getBoundingClientRect();
      reveal.classList.toggle("light", r.top < -vh * 0.95);
      if (mob.matches || rm.matches) {
        frame.style.transform = "";
        frame.style.removeProperty("--fw");
        if (r.top < vh * 0.5) {
          feed();
          reveal.classList.add("panel");
        }
        return;
      }
      const p = clamp((vh - r.top) / (vh * 1.05));
      const e = 1 - Math.pow(1 - p, 3);
      const p2 = clamp(-r.top / (vh * 0.75));
      const w0 = Math.min(1180, window.innerWidth - 48);
      const w1 = Math.min(1440, window.innerWidth - 24);
      frame.style.setProperty("--fw", w0 + (w1 - w0) * p2 + "px");
      frame.style.transform = `translateY(${(1 - e) * 90}px) rotateX(${(1 - e) * 26}deg) scale(${0.86 + 0.14 * e})`;
      reveal.classList.toggle("full", p2 > 0.55);
      reveal.classList.toggle("panel", p2 > 0.8);
      if (p2 > 0.45) feed();
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mob.addEventListener("change", onScroll);
    rm.addEventListener("change", onScroll);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mob.removeEventListener("change", onScroll);
      rm.removeEventListener("change", onScroll);
    };
  }, []);

  const rows = fed ? [FRESH, ...CHANGES.slice(0, 2)] : CHANGES;
  const unread = fed ? 6 : 5;

  return (
    <section className="reveal" id="produs" data-nav="dark" ref={secRef}>
      <div className="reveal-sticky">
        <p className="reveal-cap">
          <span className="mono">app.courtsight.ro</span> · Acum — prima pagină după autentificare ·
          date ilustrative
        </p>
        <div
          className="reveal-frame"
          ref={frameRef}
          role="img"
          aria-label="Pagina „Acum” din aplicația CourtSight, cu date ilustrative: termenele din următoarele 7 zile, ultimele modificări și detaliul unui dosar cu zi de conflict."
        >
          <div className="app" aria-hidden="true">
            <div className="app-body">
              <aside className="app-side">
                <div className="app-firm">
                  <span className="fm">
                    <Mark className="mk" />
                  </span>
                  <div>
                    <b>Cabinetul tău</b>
                    <span>Administrator</span>
                  </div>
                </div>
                <a className="on">
                  <Ic name="home" />
                  Acum
                </a>
                <a>
                  <Ic name="act" />
                  Activitate<em className={bump ? "bump" : undefined}>{unread}</em>
                </a>
                <a>
                  <Ic name="cal" />
                  Calendar
                </a>
                <p>Portofoliu</p>
                <a>
                  <Ic name="folder" />
                  Dosare
                </a>
                <a>
                  <Ic name="case" />
                  Clienți
                </a>
                <a>
                  <Ic name="folder" />
                  Dosare de lucru
                </a>
                <a>
                  <Ic name="search" />
                  Căutare
                </a>
                <p>Instrumente</p>
                <a>
                  <Ic name="doc" />
                  Rapoarte
                </a>
                <a>
                  <Ic name="chart" />
                  Statistici
                </a>
                <a>
                  <Ic name="scale" />
                  Legislație
                </a>
                <a>
                  <Ic name="clock" />
                  Pontaj
                </a>
                <p>Cabinet</p>
                <a>
                  <Ic name="doc" />
                  Facturare
                </a>
                <a className="sd-bottom">
                  <Ic name="gear" />
                  Setări
                </a>
              </aside>
              <div className="app-main">
                <div className="app-top">
                  <div className="app-search">
                    <Ic name="search" />
                    <span>Caută la portal: nume, firmă sau dosar…</span>
                    <span className="kbd">
                      <kbd>Ctrl</kbd>
                      <kbd>K</kbd>
                    </span>
                  </div>
                  <div className="app-me">
                    <i className="sync" />
                    <span className="av">AV</span>
                  </div>
                </div>
                <div className="acum-head">
                  <h3>Bună dimineața</h3>
                  <p>
                    Joi, 5 noiembrie · actualizat <span className="mono">07:02</span>
                  </p>
                </div>
                <div className="acum-actions">
                  <span className="b-app pri">
                    <Ic name="plus" />
                    Urmărește un dosar
                  </span>
                  <span className="b-app soft">+ Memento</span>
                  <span className="b-app soft">Importă din Excel</span>
                  <span className="b-app soft">Raport pentru client</span>
                  <span className="b-app soft more">⋯</span>
                </div>
                <div className="stats">
                  <div className="stat">
                    <span>Termene în 7 zile</span>
                    <b>4</b>
                  </div>
                  <div className="stat">
                    <span>Modificări necitite</span>
                    <b>{unread}</b>
                  </div>
                  <div className="stat att">
                    <span>Necesită atenție</span>
                    <b>1</b>
                  </div>
                </div>
                <div className="acum-cols">
                  <div className="pnl">
                    <h4>Termene în următoarele 7 zile</h4>
                    <div className="hr sel">
                      <span className="ava">DG</span>
                      <div>
                        <b>Dosarul Gamma</b>
                        <span className="mono">1287/117/2023 · Tribunalul Cluj · C2</span>
                      </div>
                      <time>
                        <b>Joi 5</b>
                        <span className="mono">11:00</span>
                      </time>
                      <i className="pill red">Conflict</i>
                    </div>
                    <div className="hr">
                      <span className="ava">DG</span>
                      <div>
                        <b>Dosarul Gamma — apel</b>
                        <span className="mono">355/100/2025 · Trib. Maramureș</span>
                      </div>
                      <time>
                        <b>Joi 5</b>
                        <span className="mono">13:00</span>
                      </time>
                      <i className="pill red">Conflict</i>
                    </div>
                    <div className="hr">
                      <span className="ava a2">SA</span>
                      <div>
                        <b>Alfa vs. Beta</b>
                        <span className="mono">4521/3/2024 · Tribunalul București · C6</span>
                      </div>
                      <time>
                        <b>Mar 10</b>
                        <span className="mono">09:00</span>
                      </time>
                      <i className="pill ghost">Fond</i>
                    </div>
                    <div className="hr">
                      <span className="ava a2">SA</span>
                      <div>
                        <b>Contestație la executare</b>
                        <span className="mono">2009/233/2025 · Jud. Galați · CC4n</span>
                      </div>
                      <time>
                        <b>Mie 11</b>
                        <span className="mono">09:30</span>
                      </time>
                      <i className="pill ghost">Fond</i>
                    </div>
                  </div>
                  <div className="pnl">
                    <h4>Ultimele modificări</h4>
                    <div className="chg">
                      {rows.map((r) => (
                        <div className={r.fresh ? "cr new" : "cr"} key={r.nr + r.pill}>
                          <i className={r.tone ? `pill ${r.tone}` : "pill"}>{r.pill}</i>
                          <div>
                            <b className="mono">{r.nr}</b>
                            <span>{r.info}</span>
                          </div>
                          <time>{r.t}</time>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <aside className="inset">
              <div className="in-h">
                <span className="mono">1287/117/2023</span>
                <span className="x">×</span>
              </div>
              <b className="in-t">Dosarul Gamma</b>
              <p className="in-s">Acțiune în răspundere delictuală · Tribunalul Cluj · Fond</p>
              <div className="in-conf">
                <i className="pill red">! Zi cu conflict</i>
                <p>Termene în orașe diferite: Baia Mare și Cluj-Napoca.</p>
              </div>
              <dl>
                <dt>Următorul termen</dt>
                <dd>Joi 5 nov., 11:00 · C2</dd>
                <dt>Ultima verificare</dt>
                <dd>acum 2 ore</dd>
                <dt>Responsabil</dt>
                <dd>Mihai T.</dd>
                <dt>Urmărire</dt>
                <dd>
                  <span className="pill lime">Urmărit</span>
                </dd>
              </dl>
              <div className="in-a">
                <span className="b-app pri">Verifică acum</span>
                <span className="b-app soft">⋯</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
