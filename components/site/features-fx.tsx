"use client";

import { useEffect, useRef } from "react";
import { SCREEN_URLS } from "@/components/site/features-urls";

/* Comportamentul secțiunii de funcționalități (markup-ul e randat pe server
 * în features.tsx). Portat din site-d.js:
 *  - ecran lat: pasul cel mai aproape de mijlocul ecranului devine activ;
 *    fereastra arată ecranul lui și îi pornește micro-animația, secțiunea își
 *    schimbă câmpul de culoare, iar fereastra se înclină după cursor;
 *  - telefon sau mișcare redusă: fiecare ecran stă sub pasul lui și își
 *    joacă animația o dată, când ajunge în vedere (cu mișcare redusă, direct
 *    starea finală).
 * Toate modificările sunt clase și text pe elemente; React nu re-randează. */

type Tok = { dead: boolean };

export function FeaturesFx() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const feat = ref.current?.closest("section");
    if (!feat) return;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = feat) => r.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = feat) => [...r.querySelectorAll<T>(s)];
    const steps = $$(".step");
    const stageScrs = $$(".win-body .scr");
    const slotScrs = steps.map((st) => $(".st-slot .scr", st)!);
    const rail = $$(".rail i");
    const winUrl = $(".win-url");
    const win = $(".win");
    const stage = $(".stage");
    const mob = window.matchMedia("(max-width:860px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        const t = setTimeout(() => {
          timers.delete(t);
          res();
        }, ms);
        timers.add(t);
      });

    function setS4(s: HTMLElement, all: boolean) {
      $(".s4", s)?.classList.toggle("mine", !all);
      $$(".s4seg span", s).forEach((x) => x.classList.toggle("on", (x.dataset.v === "all") === all));
    }

    function finalState(k: number, s: HTMLElement) {
      s.classList.add("go");
      if (k === 0) {
        const q = $(".s1-q", s)!;
        q.textContent = q.dataset.type ?? "";
        $$(".s1-vars i", s).forEach((v) => v.classList.add("on"));
        $(".r .w", s)?.classList.add("on");
      }
      if (k === 3) setS4(s, true);
    }

    function reset(k: number, s: HTMLElement) {
      s.classList.remove("go");
      if (k === 0) {
        $(".s1-q", s)!.textContent = "";
        $$(".s1-vars i", s).forEach((v) => v.classList.remove("on"));
        $(".r .w", s)?.classList.remove("on");
      }
      if (k === 3) setS4(s, false);
    }

    async function play(k: number, s: HTMLElement, tok: Tok) {
      if (rm.matches) {
        finalState(k, s);
        return;
      }
      reset(k, s);
      if (k === 0) {
        const q = $(".s1-q", s)!;
        const t = q.dataset.type ?? "";
        await sleep(250);
        for (let i = 1; i <= t.length; i++) {
          if (tok.dead) return;
          q.textContent = t.slice(0, i);
          await sleep(62);
        }
        for (const v of $$(".s1-vars i", s)) {
          if (tok.dead) return;
          await sleep(220);
          v.classList.add("on");
        }
        await sleep(200);
        s.classList.add("go");
        await sleep(1300);
        if (!tok.dead) $(".r .w", s)?.classList.add("on");
      } else if (k === 3) {
        s.classList.add("go");
        await sleep(1300);
        if (!tok.dead) setS4(s, true);
      } else {
        await sleep(60);
        if (!tok.dead) s.classList.add("go");
      }
    }

    /* Ecran lat: un singur ecran activ în fereastră. */
    let cur = -1;
    let tok: Tok = { dead: false };
    function activate(k: number) {
      if (k === cur) return;
      cur = k;
      tok.dead = true;
      tok = { dead: false };
      steps.forEach((s, i) => s.classList.toggle("on", i === k));
      stageScrs.forEach((s, i) => s.classList.toggle("on", i === k));
      rail.forEach((r, i) => r.classList.toggle("on", i === k));
      feat!.dataset.tint = String(k);
      if (winUrl) winUrl.textContent = SCREEN_URLS[k];
      play(k, stageScrs[k], tok);
    }
    const stacked = () => mob.matches || rm.matches;
    let ticking = false;
    function update() {
      ticking = false;
      if (stacked()) return;
      const c = window.innerHeight * 0.5;
      let best = 0;
      let bd = 1e9;
      steps.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - c);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      activate(best);
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    /* Telefon / mișcare redusă: fiecare ecran își joacă animația o dată. */
    const played = new Set<number>();
    const slotTok: Tok = { dead: false };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const k = Number((e.target as HTMLElement).dataset.k);
          io.unobserve(e.target);
          played.add(k);
          play(k, slotScrs[k], slotTok);
        }),
      { threshold: 0.35 },
    );

    function layout() {
      if (stacked()) {
        steps.forEach((st, k) => {
          st.classList.add("on");
          if (played.has(k)) return;
          if (rm.matches) {
            finalState(k, slotScrs[k]);
            played.add(k);
          } else {
            const r = st.getBoundingClientRect();
            // Ecranele de sub ecranul curent pornesc goale și se animă la sosire.
            if (r.top > window.innerHeight) reset(k, slotScrs[k]);
            io.observe(st);
          }
        });
      } else {
        io.disconnect();
        cur = -1;
        update();
      }
    }
    layout();

    /* Fereastra se înclină după cursor („pagina reacționează când te miști”). */
    const fine = window.matchMedia("(pointer:fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (rm.matches || !stage || !win) return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      win.style.setProperty("--ry", (x * 5).toFixed(2) + "deg");
      win.style.setProperty("--rx", (-y * 4).toFixed(2) + "deg");
    };
    const onLeave = () => {
      win?.style.setProperty("--ry", "0deg");
      win?.style.setProperty("--rx", "0deg");
    };
    if (fine && stage) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }

    /* „Ale mele / Tot cabinetul” se poate apăsa (e doar un filtru). */
    const onClick = (e: MouseEvent) => {
      const sp = (e.target as HTMLElement).closest<HTMLElement>(".s4seg span");
      const scr = sp?.closest<HTMLElement>(".scr");
      if (sp && scr) setS4(scr, sp.dataset.v === "all");
    };
    feat.addEventListener("click", onClick);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mob.addEventListener("change", layout);
    rm.addEventListener("change", layout);
    return () => {
      tok.dead = true;
      slotTok.dead = true;
      timers.forEach(clearTimeout);
      timers.clear();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mob.removeEventListener("change", layout);
      rm.removeEventListener("change", layout);
      stage?.removeEventListener("pointermove", onMove);
      stage?.removeEventListener("pointerleave", onLeave);
      feat.removeEventListener("click", onClick);
    };
  }, []);

  return <span ref={ref} hidden />;
}
