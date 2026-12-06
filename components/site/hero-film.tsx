"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Mark } from "@/components/site/logo";
import { Ic } from "@/components/site/sd-icons";

/* „Filmul” din erou: o bară de căutare văzută foarte de aproape, cu nume de
   instanțe și de dosare trecând prin spate; apoi cadrul se retrage, apar
   rezultatele, cursorul apasă „Urmărește”, iar o alertă coboară peste tot.
   Se reia la ~11 secunde.
 *
 * Cronologia e pe ceasul de perete (ca în design): fiecare pas așteaptă
 * momentul lui de la începutul buclei, nu suma pașilor de dinainte, deci un
 * cadru întârziat nu decalează restul. Cu `prefers-reduced-motion` se arată
 * direct starea finală. Datele sunt ilustrative. */

const COURTS = [
  "Judecătoria Galați",
  "Tribunalul București",
  "Curtea de Apel Cluj",
  "Judecătoria Sectorului 1",
  "Tribunalul Bistrița-Năsăud",
  "Curtea de Apel Iași",
  "Tribunalul Constanța",
  "Judecătoria Timișoara",
  "Tribunalul Brașov",
  "Înalta Curte de Casație și Justiție",
  "Judecătoria Craiova",
  "Tribunalul Cluj",
];

const Q = "SC ALFA SRL";

export function HeroFilm() {
  const filmRef = useRef<HTMLDivElement>(null);
  const qRef = useRef<HTMLSpanElement>(null);
  const courtRef = useRef<HTMLSpanElement>(null);
  const watchRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const film = filmRef.current!;
    const fq = qRef.current!;
    const fsCourt = courtRef.current!;
    const fwatch = watchRef.current!;
    const fcur = cursorRef.current!;
    const firstRow = rowRef.current!;
    let dead = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        const t = setTimeout(() => {
          timers.delete(t);
          res();
        }, ms);
        timers.add(t);
      });

    const finalState = () => {
      fq.textContent = Q;
      film.className = "film fade has-q s-sheet s-rows s-push";
      fwatch.classList.add("on");
    };

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (rm.matches) {
      finalState();
      return;
    }

    async function loop() {
      let T0 = performance.now() + 900;
      const at = (ms: number) => {
        const d = T0 + ms - performance.now();
        return d > 0 ? sleep(d) : Promise.resolve();
      };
      while (!dead) {
        film.classList.remove("has-q", "s-sheet", "s-rows", "s-push", "fadeout", "typing");
        film.classList.add("close");
        fwatch.classList.remove("on", "press");
        firstRow.classList.remove("hl");
        fq.textContent = "";
        fcur.style.opacity = "0";
        await at(0);
        if (dead) return;
        film.classList.add("typing");
        for (let i = 1; i <= Q.length; i++) {
          await at(150 + i * 82);
          if (dead) return;
          fq.textContent = Q.slice(0, i);
          film.classList.add("has-q");
        }
        await at(1350);
        if (dead) return;
        film.classList.remove("typing", "close");
        film.classList.add("s-sheet");
        for (let i = 0; i < 12; i++) {
          await at(1350 + i * 100);
          if (dead) return;
          fsCourt.textContent = COURTS[i % COURTS.length];
        }
        await at(2650);
        if (dead) return;
        film.classList.add("s-rows");
        await at(3900);
        if (dead) return;
        const fr = film.getBoundingClientRect();
        const wr = fwatch.getBoundingClientRect();
        fcur.style.transition = "none";
        fcur.style.transform = `translate(${fr.width * 0.62}px,${wr.top - fr.top + 150}px)`;
        await sleep(30);
        if (dead) return;
        fcur.style.transition = "";
        fcur.style.opacity = "1";
        fcur.style.transform = `translate(${wr.left - fr.left + wr.width * 0.42}px,${wr.top - fr.top + wr.height * 0.45}px)`;
        await at(4850);
        if (dead) return;
        firstRow.classList.add("hl");
        await at(5100);
        if (dead) return;
        fwatch.classList.add("press");
        await at(5250);
        if (dead) return;
        fwatch.classList.remove("press");
        fwatch.classList.add("on");
        await at(5800);
        if (dead) return;
        fcur.style.opacity = "0";
        film.classList.add("s-push");
        await at(10400);
        if (dead) return;
        film.classList.add("fadeout");
        await at(11200);
        T0 += 11300;
      }
    }
    loop();

    return () => {
      dead = true;
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  return (
    <div
      className="film fade close"
      style={{ "--d": 4 } as CSSProperties}
      ref={filmRef}
      role="img"
      aria-label="Demonstrație animată cu date ilustrative: căutare în toate instanțele, urmărirea unui dosar și alerta pentru termenul nou"
    >
      <div className="fly" aria-hidden="true">
        <span className="mono">4521/3/2024</span>
        <span>Dosarul Gamma</span>
        <span className="mono">1287/117/2023</span>
        <span>Tribunalul București</span>
        <span>contestație la executare</span>
        <span className="mono">355/100/2025</span>
        <span>Curtea de Apel Cluj</span>
        <span>SC ALFA DISTRIBUTIE SRL</span>
        <span className="mono">2009/233/2025</span>
        <span>Judecătoria Galați</span>
      </div>
      <div className="film-bar">
        <Ic name="search" />
        <span className="film-q">
          <span ref={qRef} />
          <i className="caret" />
          <span className="film-ph">Caută la portal: nume, firmă sau dosar…</span>
        </span>
        <span className="kbd">
          <kbd>Ctrl</kbd>
          <kbd>K</kbd>
        </span>
      </div>
      <div className="film-sheet">
        <div className="film-status">
          <span className="sweep">
            <i />
          </span>
          <span className="fs-txt">Se caută în toate instanțele…</span>
          <span className="fs-court mono" ref={courtRef}>
            Judecătoria Galați
          </span>
        </div>
        <p className="film-interp">
          Interpretat ca nume de parte · <b>2 scrieri căutate</b>
          <span className="fi-v">
            {" "}
            · <span className="mono">SC ALFA SRL</span>, <span className="mono">ALFA</span>
          </span>
        </p>
        <div className="film-rows">
          <div className="fr" ref={rowRef}>
            <div className="fr-m">
              <b className="mono">2009/233/2025</b>
              <span>Judecătoria Galați · Fond · contestație la executare</span>
            </div>
            <time className="soon">
              11 nov. 2026<small>09:30 · CC4n</small>
            </time>
            <span className="watch" ref={watchRef}>
              <span className="w-off">Urmărește</span>
              <span className="w-on">
                <Ic name="check" />
                Urmărit
              </span>
            </span>
          </div>
          <div className="fr">
            <div className="fr-m">
              <b className="mono">3365/112/2013</b>
              <span>Tribunalul Bistrița-Năsăud · Fond · procedura insolvenței</span>
            </div>
            <time className="soon">
              26 ian. 2027<small>09:00 · C1</small>
            </time>
            <span className="watch">
              <span className="w-off">Urmărește</span>
            </span>
          </div>
          <div className="fr">
            <div className="fr-m">
              <b className="mono">38001/3/2017</b>
              <span>Tribunalul București · Apel · pretenții</span>
            </div>
            <time>fără termen viitor</time>
            <span className="watch">
              <span className="w-off">Urmărește</span>
            </span>
          </div>
          <div className="fr">
            <div className="fr-m">
              <b className="mono">1782/118/2022</b>
              <span>Tribunalul Constanța · Fond · drepturi bănești</span>
            </div>
            <time>fără termen viitor</time>
            <span className="watch">
              <span className="w-off">Urmărește</span>
            </span>
          </div>
        </div>
      </div>
      <i className="film-cursor" ref={cursorRef} />
      <div className="film-push">
        <span className="pm">
          <Mark className="mk" />
        </span>
        <div>
          <p>
            <b>CourtSight</b>
            <time>acum</time>
          </p>
          <b>Termen nou · 2009/233/2025</b>
          <span>11 nov. 2026, 09:30 · Judecătoria Galați</span>
        </div>
      </div>
    </div>
  );
}
