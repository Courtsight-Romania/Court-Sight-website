"use client";

import { useEffect, useRef } from "react";
import { SLAB_Y } from "@/components/site/how-slabs";

/* Plăcile din „Cum funcționează”, conduse de derulare (portat din site-d.js).
   Secțiunea are 300vh; partea lipită de ecran se împarte în trei: fiecare
   placă coboară cu 300px și apare, iar pasul ei din legendă se deschide.
   Un clic pe legendă derulează la pasul respectiv. */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function HowFx() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const how = ref.current?.closest("section");
    if (!how) return;
    const slabs = [...how.querySelectorAll<HTMLElement>(".slab")];
    const lgs = [...how.querySelectorAll<HTMLElement>(".lg")];
    const mob = window.matchMedia("(max-width:860px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => mob.matches || rm.matches;

    let ticking = false;
    function update() {
      ticking = false;
      if (still()) {
        slabs.forEach((s, i) => {
          s.style.setProperty("--y", SLAB_Y[i] + "px");
          s.style.setProperty("--o", "1");
        });
        return;
      }
      const vh = window.innerHeight;
      const r = how!.getBoundingClientRect();
      const q = clamp(-r.top / (r.height - vh));
      const k = Math.min(2, Math.floor(q * 3.0001));
      slabs.forEach((s, i) => {
        const p = i === 0 ? clamp(0.35 + q * 6) : clamp((q * 3 - i + 0.25) * 2.2);
        const e = 1 - Math.pow(1 - p, 3);
        s.style.setProperty("--y", SLAB_Y[i] - (1 - e) * 300 + "px");
        s.style.setProperty("--o", e.toFixed(3));
        s.classList.toggle("on", i === k);
      });
      lgs.forEach((l, i) => l.classList.toggle("on", i === k));
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest(".lg button");
      const li = btn?.closest<HTMLElement>(".lg");
      if (!li || still()) return;
      const i = Number(li.dataset.k);
      const r = how!.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      window.scrollTo({ top: window.scrollY + r.top + span * (i / 3 + 0.12), behavior: "smooth" });
    };

    update();
    how.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mob.addEventListener("change", onScroll);
    rm.addEventListener("change", onScroll);
    return () => {
      how.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mob.removeEventListener("change", onScroll);
      rm.removeEventListener("change", onScroll);
    };
  }, []);

  return <span ref={ref} hidden />;
}
