"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/site/logo";
import { Ic } from "@/components/site/sd-icons";
import { APP_URL } from "@/lib/contact";

const LINKS = [
  { id: "functionalitati", label: "Funcționalități" },
  { id: "surse", label: "Surse de date" },
  { id: "securitate", label: "Securitate" },
  { id: "intrebari", label: "Întrebări" },
];

/** Ancoră în pagina principală: simplă pe ea, prin Link de pe celelalte pagini. */
function ToHome({
  home,
  hash,
  className,
  onClick,
  children,
  label,
}: {
  home: boolean;
  hash: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
  label?: string;
}) {
  return home ? (
    <a href={`#${hash}`} className={className} onClick={onClick} aria-label={label}>
      {children}
    </a>
  ) : (
    <Link href={hash === "top" ? "/" : `/#${hash}`} className={className} onClick={onClick} aria-label={label}>
      {children}
    </Link>
  );
}

/* Capsula își schimbă tonul după secțiunea de sub ea: sticlă închisă peste
   secțiunile închise, sticlă deschisă peste cele deschise. Fiecare secțiune
   își declară tonul cu `data-nav`; „Produsul” (#produs) trece din închis în
   deschis pe parcurs și își pune singur clasa `light`. Clasele se pun direct
   pe element (fără stare React), ca derularea să nu re-randeze bara. */
export function NavBar({ home }: { home: boolean }) {
  const navRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      nav.classList.toggle("scrolled", window.scrollY > 24 || openRef.current);
      let theme = home ? "dark" : "light";
      for (const s of document.querySelectorAll<HTMLElement>("[data-nav]")) {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) {
          theme = s.dataset.nav === "light" || s.classList.contains("light") ? "light" : "dark";
          break;
        }
      }
      nav.classList.toggle("on-light", theme === "light");
      nav.classList.toggle("on-dark", theme !== "light");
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
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

  useEffect(() => {
    openRef.current = open;
    const nav = navRef.current;
    if (!nav) return;
    nav.classList.toggle("scrolled", open || window.scrollY > 24);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav on-dark" ref={navRef}>
      <div className="nav-in">
        <ToHome home={home} hash="top" className="lockup" label="CourtSight, acasă">
          <Logo />
        </ToHome>
        <nav className="nav-links" aria-label="Principal">
          {LINKS.map((l) => (
            <ToHome key={l.id} home={home} hash={l.id}>
              {l.label}
            </ToHome>
          ))}
        </nav>
        <div className="nav-cta">
          <a className="nav-login" href={APP_URL}>
            Intră în cont
          </a>
          <ToHome home={home} hash="acces" className="btn btn-lime btn-sm">
            Cere acces
          </ToHome>
          <button
            type="button"
            className="nav-menu"
            aria-label={open ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={open}
            aria-controls="sheet"
            onClick={() => setOpen((o) => !o)}
          >
            <Ic name="menu" />
          </button>
        </div>
      </div>
      {/* `hidden` trebuie să bată `display:grid` din .sheet: vezi .sheet[hidden] în CSS. */}
      <nav className="sheet" id="sheet" hidden={!open} aria-label="Meniu">
        {LINKS.map((l) => (
          <ToHome key={l.id} home={home} hash={l.id} onClick={close}>
            {l.label}
          </ToHome>
        ))}
        <a href={APP_URL} onClick={close}>
          Intră în cont
        </a>
      </nav>
    </header>
  );
}
