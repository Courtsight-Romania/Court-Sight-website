import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   Marca CourtSight — logoul real, același ca în aplicație.

   O carte deschisă, cu o lupă deasupra cotorului, într-un pătrat rotunjit.
   Traseele sunt copiate din aplicație (`Court-Sight-dashboard/public/index.html`,
   `.marca__semn`), care le-a luat din `logo.png` (1024×1024). De aici
   `viewBox="162 162 700 700"`: decupajul din pânza de 1024 în jurul cadrului.

   Până pe 03.11.2026 site-ul avea o reconstrucție proprie, cu pagini mai
   subțiri și altă lupă: lângă aplicație arăta ca alt produs. Dacă se schimbă
   marca, se schimbă întâi în aplicație și apoi se copiază aici, în
   `app/icon.svg`, în `app/opengraph-image.tsx` și în `public/brand/`.
--------------------------------------------------------------------------- */

export const MARCA = {
  viewBox: "162 162 700 700",
  cadru: { x: 194.5, y: 193.5, w: 635, h: 635, rx: 168, grosime: 65 },
  paginaStanga:
    "M303 432 C319 415 338 404 360 398 L360 597 C425 590 478 616 512 658 L512 733 C476 670 396 636 303 668 Z",
  paginaDreapta:
    "M721 432 C705 415 686 404 664 398 L664 597 C599 590 546 616 512 658 L512 733 C548 670 628 636 721 668 Z",
  lupa: { cx: 512, cy: 404, r: 91.5, grosime: 43 },
  coada: { x: 489, y: 505, w: 46, h: 93, rx: 23 },
} as const;

type Accent = "verde" | "lime" | "current";

const ACCENT: Record<Accent, string> = {
  verde: "var(--color-verde)",
  lime: "var(--color-lime)",
  current: "currentColor",
};

function Semn({
  tus,
  accent,
  fundal,
  withFrame = true,
}: {
  tus: string;
  accent: string;
  fundal?: string;
  withFrame?: boolean;
}) {
  const { cadru, lupa, coada } = MARCA;
  return (
    <>
      {withFrame && (
        <rect
          x={cadru.x}
          y={cadru.y}
          width={cadru.w}
          height={cadru.h}
          rx={cadru.rx}
          fill={fundal ?? "none"}
          stroke={tus}
          strokeWidth={cadru.grosime}
        />
      )}
      <path d={MARCA.paginaStanga} fill={tus} />
      <path d={MARCA.paginaDreapta} fill={tus} />
      <circle cx={lupa.cx} cy={lupa.cy} r={lupa.r} fill="none" stroke={accent} strokeWidth={lupa.grosime} />
      <rect x={coada.x} y={coada.y} width={coada.w} height={coada.h} rx={coada.rx} fill={accent} />
    </>
  );
}

export function Mark({
  className,
  accent = "current",
  withFrame = true,
  ...props
}: React.ComponentProps<"svg"> & {
  accent?: Accent;
  withFrame?: boolean;
}) {
  return (
    <svg
      viewBox={MARCA.viewBox}
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <Semn tus="currentColor" accent={ACCENT[accent]} withFrame={withFrame} />
    </svg>
  );
}

/**
 * Marca pe placă de cerneală — avatar social, app icon.
 * Pentru tabul browserului există `app/icon.svg`: cadrul plin cu alb, ca în
 * aplicație, fiindcă verdele pe transparent dispare pe tabul întunecat.
 */
export function MarkTile({
  className,
  withFrame = true,
  ...props
}: React.ComponentProps<"svg"> & { withFrame?: boolean }) {
  return (
    <svg
      viewBox="112 112 800 800"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <rect x="112" y="112" width="800" height="800" rx="176" fill="var(--color-ink)" />
      <Semn tus="var(--color-on-ink)" accent="var(--color-lime)" withFrame={withFrame} />
    </svg>
  );
}

/* --------------------------------------------------------------------------- */

export function Wordmark({
  className,
  splitAccent = false,
}: {
  className?: string;
  splitAccent?: boolean;
}) {
  return (
    <span
      className={cn(
        "font-display text-[1.0625rem] leading-none font-semibold tracking-[-0.02em]",
        className,
      )}
    >
      Court
      <span className={splitAccent ? "text-lime" : undefined}>Sight</span>
    </span>
  );
}

export function Logo({
  className,
  accent = "current",
  splitAccent = false,
  markClassName = "size-[1.375rem]",
}: {
  className?: string;
  accent?: Accent;
  splitAccent?: boolean;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark accent={accent} className={markClassName} />
      <Wordmark splitAccent={splitAccent} />
    </span>
  );
}
