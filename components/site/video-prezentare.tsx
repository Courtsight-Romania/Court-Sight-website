"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

/* Videoul de prezentare („înainte → acum”, v4 din 20.10.2026,
 * `videos/courtsight-gasesc/final/inainte-acum-v4-16x9.mp4`), pe ecranul
 * laptopului din erou.
 *
 * Două fișiere:
 *  - `prezentare-laptop.mp4` (960px, fără sunet, 1,8 MB) rulează în buclă pe
 *    ecranul laptopului, ca o demonstrație vie. Doar pe ecrane de la 768px și
 *    fără `prefers-reduced-motion`; altfel rămâne coperta. Pornește abia când
 *    laptopul e pe ecran și se oprește când iese.
 *  - `prezentare.mp4` (1080p, cu voce, 8 MB) se încarcă DOAR la click, într-o
 *    fereastră mare peste pagină. Pe laptop, cu 490px lățime, vocea și
 *    textele n-ar avea loc.
 *
 * Butonul din erou („Vezi videoul”) e în altă componentă; cele două vorbesc
 * printr-un eveniment pe `window`, ca eroul să rămână componentă de server. */

const EVENIMENT = "courtsight:video";

/* „Merită bucla?”: ecran de la 768px și fără „mai puțină mișcare”. Pe server
   (și la prima randare) răspunsul e nu, deci nu se cere niciun fișier. */
const CERERE_MISCARE = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
function abonareMiscare(cb: () => void) {
  const m = window.matchMedia(CERERE_MISCARE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
const faraAbonare = () => () => {};

export function deschideVideo() {
  window.dispatchEvent(new Event(EVENIMENT));
}

export function ButonVideo({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={deschideVideo}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-[0.5rem] border border-hairline-ink-strong px-5 text-[0.9375rem] font-medium whitespace-nowrap text-on-ink transition-colors duration-150 hover:border-on-ink-muted hover:bg-white/5",
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-lime">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
      </svg>
      Vezi videoul · 54 s
    </button>
  );
}

export function VideoLaptop() {
  const previewRef = useRef<HTMLVideoElement>(null);
  const mareRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const miscare = useSyncExternalStore(
    abonareMiscare,
    () => window.matchMedia(CERERE_MISCARE).matches,
    () => false,
  );
  const [deschis, setDeschis] = useState(false);
  /* Portalul cere `document`, care pe server nu există. */
  const inBrowser = useSyncExternalStore(faraAbonare, () => true, () => false);

  /* Bucla fără sunet merge doar cât laptopul e vizibil. */
  useEffect(() => {
    const v = previewRef.current;
    if (!v || !miscare) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !deschis) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [miscare, deschis]);

  useEffect(() => {
    const deschide = () => {
      setDeschis(true);
      previewRef.current?.pause();
      dialogRef.current?.showModal();
      const v = mareRef.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    };
    window.addEventListener(EVENIMENT, deschide);
    return () => window.removeEventListener(EVENIMENT, deschide);
  }, []);

  function inchide() {
    mareRef.current?.pause();
    dialogRef.current?.close();
  }

  return (
    <>
      <div className="absolute inset-0 overflow-hidden rounded-lg bg-[#07130e]">
        <video
          ref={previewRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={miscare ? "/video/prezentare-laptop.mp4" : undefined}
          poster="/img/prezentare-poster-laptop.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
        />
        <button
          type="button"
          onClick={deschideVideo}
          className="group absolute inset-0 flex items-end justify-start p-3"
          aria-label="Pornește videoul de prezentare, 54 de secunde, cu sunet"
        >
          <span className="flex items-center gap-2 rounded-full bg-ink/90 py-2 pr-4 pl-3 text-[0.8125rem] font-medium text-on-ink shadow-lg ring-1 ring-white/10 transition-transform group-hover:scale-105 group-focus-visible:scale-105">
            <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-lime">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
            Cu sunet · 54 s
          </span>
        </button>
      </div>

      {/* Fereastra mare, mutată în <body>: laptopul e înclinat în 3D, iar
          nimic din ea nu trebuie să moștenească transformarea. `<dialog>`
          nativ: Esc o închide și focusul rămâne înăuntru. Videoul mare are
          `preload="none"`, deci nu se descarcă nimic până la Play. */}
      {inBrowser && createPortal(
      <dialog
        ref={dialogRef}
        onClose={() => {
          mareRef.current?.pause();
          setDeschis(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) inchide();
        }}
        className="m-auto w-[min(92vw,1200px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
        aria-label="Videoul de prezentare CourtSight"
      >
        <div className="relative">
          <button
            type="button"
            onClick={inchide}
            className="absolute -top-11 right-0 flex h-9 items-center gap-2 rounded-full px-3 text-sm text-white/85 hover:text-white"
          >
            Închide
            <svg aria-hidden viewBox="0 0 24 24" className="size-4 stroke-current" fill="none" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <video
            ref={mareRef}
            className="block aspect-video w-full rounded-card bg-black"
            src="/video/prezentare.mp4"
            poster="/img/prezentare-poster.webp"
            controls
            playsInline
            preload="none"
          />
        </div>
      </dialog>,
      document.body,
      )}
    </>
  );
}
