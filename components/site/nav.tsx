import { NavBar } from "@/components/site/nav-bar";
import { SdIconSprite } from "@/components/site/sd-icons";

/* Bara de sus a direcției D: o capsulă de sticlă, fixă, pe toate paginile.
 *
 * `home`: pe pagina principală linkurile sunt ancore în pagină. Pe celelalte
 * pagini (legale) duc înapoi la „/#…”, iar un distanțier ține locul barei,
 * fiindcă bara e fixă și ar acoperi începutul textului.
 *
 * Tot aici se desenează, o singură dată, simbolurile iconițelor folosite în
 * pagină (bara există pe orice pagină care le folosește). */
export function Nav({ home = false }: { home?: boolean }) {
  return (
    <div className="sd">
      <SdIconSprite />
      <NavBar home={home} />
      {!home && <div className="nav-spacer" aria-hidden="true" />}
    </div>
  );
}
