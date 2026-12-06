"use client";

import { useEffect, useRef } from "react";

/* Acordeonul din FAQ: o singură întrebare deschisă, cu aria-expanded ținut la
   zi. Markup-ul e randat pe server (faq.tsx); aici doar se comută clasele. */
export function FaqFx() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sec = ref.current?.closest("section");
    if (!sec) return;
    const qs = [...sec.querySelectorAll<HTMLElement>(".q")];
    const set = (q: HTMLElement, open: boolean) => {
      q.classList.toggle("open", open);
      q.querySelector("button")?.setAttribute("aria-expanded", String(open));
    };
    const onClick = (e: MouseEvent) => {
      const q = (e.target as HTMLElement).closest<HTMLElement>(".q");
      if (!q || !(e.target as HTMLElement).closest(".q button")) return;
      const was = q.classList.contains("open");
      qs.forEach((x) => set(x, false));
      set(q, !was);
    };
    sec.addEventListener("click", onClick);
    return () => sec.removeEventListener("click", onClick);
  }, []);

  return <span ref={ref} hidden />;
}
