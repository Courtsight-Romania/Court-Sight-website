"use client";

import { useEffect, useRef } from "react";

/* Semnătura mare din subsol: „CourtSight” în Newsreader 600, potrivită exact
   pe lățimea paginii (se recalculează când se încarcă fontul și la resize). */
export function BigMark() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const avail = (el.parentElement?.clientWidth ?? 0) - 40;
      if (avail > 0 && el.scrollWidth > 0) el.style.fontSize = (100 * avail) / el.scrollWidth + "px";
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit, { passive: true });
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <div className="bigmark" aria-hidden="true">
      <span ref={ref}>CourtSight</span>
    </div>
  );
}
