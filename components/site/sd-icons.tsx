/* Iconițele direcției D, ca simboluri SVG desenate o singură dată în pagină
   (în bara de sus, prezentă pe toate paginile) și folosite prin <use>.
   Marca nu e aici: ea vine din logo.tsx, sursa ei unică. */

export type IconName =
  | "search"
  | "bell"
  | "cal"
  | "case"
  | "home"
  | "act"
  | "folder"
  | "users"
  | "globe"
  | "shield"
  | "doc"
  | "clock"
  | "keys"
  | "chart"
  | "scale"
  | "gear"
  | "arrow"
  | "check"
  | "plus"
  | "eye"
  | "menu";

export function Ic({ name, className = "ic" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  );
}

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;
const R = { strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SdIconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-search" viewBox="0 0 20 20">
          <circle cx="8.75" cy="8.75" r="5.75" {...S} />
          <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-bell" viewBox="0 0 20 20">
          <path d="M5 13.5V9a5 5 0 0110 0v4.5l1.5 1.5h-13z" {...S} strokeLinejoin="round" />
          <path d="M8.2 17a2 2 0 003.6 0" {...S} strokeLinecap="round" />
        </symbol>
        <symbol id="i-cal" viewBox="0 0 20 20">
          <rect x="3" y="4.5" width="14" height="12.5" rx="2.5" {...S} />
          <path d="M3 8.5h14M7 2.75v3.5M13 2.75v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-case" viewBox="0 0 20 20">
          <rect x="3" y="6.5" width="14" height="10.5" rx="2.5" {...S} />
          <path d="M7.5 6.5V5a1.5 1.5 0 011.5-1.5h2A1.5 1.5 0 0112.5 5v1.5M3 11h14" {...S} />
        </symbol>
        <symbol id="i-home" viewBox="0 0 20 20">
          <path d="M3.5 9L10 3.75 16.5 9v7a1 1 0 01-1 1h-3.5v-5h-4v5H4.5a1 1 0 01-1-1z" {...S} strokeLinejoin="round" />
        </symbol>
        <symbol id="i-act" viewBox="0 0 20 20">
          <path d="M3.5 16.5l1-4L13 4a1.8 1.8 0 012.6 2.6L7.1 15.1z" {...S} strokeLinejoin="round" />
          <path d="M3.5 16.5h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-folder" viewBox="0 0 20 20">
          <path
            d="M2.75 6a1.5 1.5 0 011.5-1.5h3.4l1.6 1.75h6.5a1.5 1.5 0 011.5 1.5v7.5a1.5 1.5 0 01-1.5 1.5H4.25a1.5 1.5 0 01-1.5-1.5z"
            {...S}
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="i-users" viewBox="0 0 20 20">
          <circle cx="7.5" cy="7" r="2.75" {...S} />
          <path
            d="M2.75 16.5c.6-2.7 2.4-4.1 4.75-4.1s4.15 1.4 4.75 4.1M12.5 4.6a2.75 2.75 0 010 4.8M14.6 12.6c1.3.5 2.2 1.8 2.65 3.9"
            {...S}
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="i-globe" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="7" {...S} />
          <path d="M3 10h14M10 3c2 2.2 2.8 4.4 2.8 7S12 14.8 10 17c-2-2.2-2.8-4.4-2.8-7S8 5.2 10 3z" {...S} />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 20 20">
          <path d="M10 2.75l6 2.25v4.6c0 3.7-2.5 6.4-6 7.65-3.5-1.25-6-3.95-6-7.65V5z" {...S} strokeLinejoin="round" />
          <path d="M7.4 10l1.8 1.8 3.5-3.6" {...S} {...R} />
        </symbol>
        <symbol id="i-doc" viewBox="0 0 20 20">
          <path d="M5 2.75h6.5L15 6.25v10a1 1 0 01-1 1H5a1 1 0 01-1-1v-12.5a1 1 0 011-1z" {...S} strokeLinejoin="round" />
          <path d="M11.25 2.75V6.5H15M7 10.5h6M7 13.5h4" {...S} strokeLinecap="round" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="7" {...S} />
          <path d="M10 6.2V10l2.6 1.6" {...S} strokeLinecap="round" />
        </symbol>
        <symbol id="i-keys" viewBox="0 0 20 20">
          <circle cx="7" cy="7" r="2.6" {...S} />
          <circle cx="13" cy="7" r="2.6" {...S} />
          <path
            d="M2.75 17c.6-2.6 2.2-4 4.25-4s3.65 1.4 4.25 4M10.4 13.3c.7-.2 1.5-.3 2.6-.3 2.05 0 3.65 1.4 4.25 4"
            {...S}
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 20 20">
          <path d="M3.5 16.5h13M6 13.5v-3M10 13.5v-7M14 13.5v-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-scale" viewBox="0 0 20 20">
          <path
            d="M10 3v14M6 17h8M4 6h12M4 6l-2 5a2.2 2.2 0 004 0zM16 6l-2 5a2.2 2.2 0 004 0z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            {...R}
          />
        </symbol>
        <symbol id="i-gear" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="2.6" {...S} />
          <path
            d="M10 2.75v2M10 15.25v2M17.25 10h-2M4.75 10h-2M15.1 4.9l-1.4 1.4M6.3 13.7l-1.4 1.4M15.1 15.1l-1.4-1.4M6.3 6.3L4.9 4.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 20 20">
          <path d="M4 10h11.5M11 5.5L15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.6" {...R} />
        </symbol>
        <symbol id="i-check" viewBox="0 0 20 20">
          <path d="M5 10.5l3.2 3.2L15 6.8" fill="none" stroke="currentColor" strokeWidth="1.8" {...R} />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 20 20">
          <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="i-eye" viewBox="0 0 20 20">
          <path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5z" {...S} strokeLinejoin="round" />
          <circle cx="10" cy="10" r="2.3" {...S} />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 20 20">
          <path d="M3.5 7h13M3.5 13h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
