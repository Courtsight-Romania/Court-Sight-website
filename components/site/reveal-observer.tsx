"use client";

import { useEffect, useRef } from "react";

/* Apariția la derulare din direcția D: blocurile `.rv` urcă și apar, titlurile
 * `.split` apar cuvânt cu cuvânt, iar `[data-go]` (comparația din „Problema”)
 * își pornește animația când e destul de vizibil.
 *
 * Elementele se ascund abia după ce scriptul rulează (clasa `sd-ready` pe
 * rădăcina paginii); ce e deja pe ecran în acel moment primește direct `in`,
 * ca să nu clipească. Fără JavaScript, totul rămâne vizibil. Cu mișcare
 * redusă, CSS-ul le arată pe toate oricum. */
export function RevealObserver() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".sd-page");
    if (!root) return;
    const vh = window.innerHeight;
    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < vh * 0.94 && r.bottom > 0;
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll(".rv, .split").forEach((el) => {
      if (inView(el)) el.classList.add("in");
      else io.observe(el);
    });

    const go = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("go");
            go.unobserve(e.target);
          }
        }),
      { threshold: 0.4 },
    );
    root.querySelectorAll("[data-go]").forEach((el) => go.observe(el));

    root.classList.add("sd-ready");
    return () => {
      io.disconnect();
      go.disconnect();
    };
  }, []);

  return <span ref={ref} hidden />;
}
