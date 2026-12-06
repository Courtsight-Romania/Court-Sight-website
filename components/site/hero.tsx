import type { CSSProperties } from "react";
import { HeroFilm } from "@/components/site/hero-film";
import { MeshDrift } from "@/components/site/mesh-drift";
import { Ic } from "@/components/site/sd-icons";

/* Eroul direcției D: shaderul mărcii sub un văl închis, titlul pe două
   rânduri, cele două butoane și „filmul” produsului (HTML + WebGL, nu video):
   căutare în toate instanțele → rezultate → Urmărește → alertă. */
export function Hero() {
  return (
    <section className="hero" id="hero" data-nav="dark">
      <MeshDrift className="hero-stage" preset="brand" cursor startAt={14}>
        <div className="hero-veil" />
        <div className="grain" />
      </MeshDrift>
      <div className="hero-copy" id="continut">
        <p className="hero-eyebrow fade" style={{ "--d": 0 } as CSSProperties}>
          <i className="live" />
          Dosare pe rolul instanțelor
        </p>
        <h1 className="serif fade" style={{ "--d": 1 } as CSSProperties}>
          Știi în fiecare dimineață <br className="br-d" />
          ce&nbsp;s-a mișcat în dosarele tale.
        </h1>
        <p className="hero-sub fade" style={{ "--d": 2 } as CSSProperties}>
          Fără să le verifici pe portal unul câte unul. CourtSight urmărește zilnic dosarele
          cabinetului în toate instanțele din țară.
        </p>
        <div className="hero-btns fade" style={{ "--d": 3 } as CSSProperties}>
          <a className="btn btn-lime" href="#acces">
            Cere acces
          </a>
          <a className="btn btn-glass" href="#functionalitati">
            Vezi cum funcționează <Ic name="arrow" />
          </a>
        </div>
      </div>
      <HeroFilm />
      <a className="scroll-hint" href="#produs" aria-label="Derulează">
        <i />
      </a>
    </section>
  );
}
