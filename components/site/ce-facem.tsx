import Image from "next/image";
import { ShaderFundal } from "@/components/site/shader-fundal";
import { Container, Section, SectionHeader } from "@/components/site/ui/primitives";
import { cn } from "@/lib/utils";

/* Tot ce face CourtSight, pe scurt, într-o singură secțiune.
 *
 * Până pe 03.11.2026 pagina avea trei secțiuni la rând — „Problema”
 * (Informația e publică…), „Soluția” (Un motor, două moduri…) și „Cum
 * funcționează” (De la un nume ambiguu…) — care spuneau toate același lucru:
 * căutarea. Produsul face mult mai mult, așa că le-am contopit aici. Fișierele
 * vechi rămân în repo (problem.tsx, solution.tsx, how-it-works.tsx).
 *
 * Cele două ilustrații sunt capturi REALE din aplicație (mock-ui, date
 * sintetice, numele înlocuite înainte de captură), nu interfață redesenată.
 * Fiecare rând descrie o funcție care e în producție. */

type Grup = { titlu: string; nota: string; puncte: { t: string; d: string }[] };

const TERMENE: Grup["puncte"] = [
  {
    t: "Urmărire zilnică",
    d: "Termen nou, mutat sau anulat, soluție, cale de atac — în toate instanțele din țară.",
  },
  {
    t: "Agenda de dimineață",
    d: "Un singur email pe zi, cu termenele de azi și de mâine și ce s-a schimbat peste noapte.",
  },
  {
    t: "Calendar",
    d: "Google Calendar, Outlook sau Apple Calendar, plus mementourile tale și zilele cu conflicte.",
  },
  {
    t: "„Ai fost dat în judecată”",
    d: "Afli când un client apare într-un dosar nou, uneori înainte de citație.",
  },
];

const DOSAR: Grup["puncte"] = [
  { t: "Traseul procesual", d: "Fond, apel și recurs legate într-un singur fir." },
  {
    t: "Dosare similare",
    d: "Cum s-au terminat dosarele cu același obiect la aceeași instanță: admise, respinse, durata.",
  },
  { t: "Raport pentru client", d: "Statusul în limbaj de om, ca PDF sau Word." },
  {
    t: "Semnal pe calea de atac",
    d: "Când apare soluția, îți spunem să verifici comunicarea. Nu calculăm termenul în locul tău.",
  },
];

const GRUPE: Grup[] = [
  {
    titlu: "Căutare",
    nota: "în toată țara",
    puncte: [
      {
        t: "Un nume, toate instanțele",
        d: "Toate scrierile odată: cu ș sau ş, cu sau fără diacritice, SRL scris oricum.",
      },
      {
        t: "Legislație la zi",
        d: "Codurile și legile uzuale în vigoare, cu alertă când se modifică un articol urmărit și deciziile CCR și ÎCCJ.",
      },
    ],
  },
  {
    titlu: "Firme",
    nota: "cu cine ai de-a face",
    puncte: [
      { t: "ANAF și bilanț", d: "Starea fiscală și ultimul bilanț, cu evoluția pe șase ani." },
      {
        t: "Insolvență și faliment",
        d: "Din registrul ONRC și din dosarul de pe portal, la tribunalul sediului.",
      },
      {
        t: "Executări și contracte cu statul",
        d: "Popriri, ordonanțe de plată și cine o plătește din bani publici.",
      },
    ],
  },
  {
    titlu: "Cabinet",
    nota: "munca de zi cu zi",
    puncte: [
      {
        t: "Pontaj și raport de ore",
        d: "Ore pe dosar sau pe client, cu totaluri și valoarea după tarifele tale.",
      },
      { t: "Facturare", d: "Facturile prin Oblio sau SmartBill, din același cont." },
      {
        t: "Taxă de timbru",
        d: "Calculată după OUG 80/2013, cu temeiul arătat la fiecare pas.",
      },
      {
        t: "Toată echipa",
        d: "Dosarele pe clienți, aceleași pentru toți colegii din casă.",
      },
    ],
  },
];

function Lista({ puncte, className }: { puncte: Grup["puncte"]; className?: string }) {
  return (
    <ul className={cn("space-y-5", className)}>
      {puncte.map((p) => (
        <li key={p.t} className="flex gap-3.5">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
          <div className="min-w-0">
            <p className="font-medium text-on-ink">{p.t}</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-on-ink-muted">{p.d}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* Captura într-o ramă de fereastră: bara de sus spune „asta e aplicația”, nu
   o ilustrație. `sizes` e pe jumătate de ecran pe desktop, plin pe telefon. */
function Captura({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-card border border-hairline-ink bg-ink-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div aria-hidden className="flex items-center gap-1.5 border-b border-hairline-ink px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-on-ink-faint/40" />
        <span className="size-2 rounded-full bg-on-ink-faint/40" />
        <span className="size-2 rounded-full bg-on-ink-faint/40" />
        <span className="ml-3 text-[0.6875rem] text-on-ink-faint">app.courtsight.ro</span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="block h-auto w-full"
      />
    </figure>
  );
}

export function CeFacem() {
  return (
    <Section id="functionalitati" tone="ink" className="overflow-hidden">
      <ShaderFundal className="pointer-events-none absolute inset-0 -z-10 opacity-25" />

      <Container className="relative py-20 sm:py-28">
        <SectionHeader
          tone="ink"
          eyebrow="Ce facem"
          title="Mai mult decât un motor de căutare."
          lead="Portalul instanțelor îți arată un dosar când îl ceri. Tot restul — urmărirea zilnică, termenele, firmele, orele și facturile — rămânea de făcut de mână. CourtSight le adună într-un singur cont, pentru tot cabinetul."
        />

        {/* Ilustrația 1: termenele, problema principală. */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="min-w-0">
            <h3 className="text-2xl leading-snug">Dosarele și termenele, urmărite în locul tău</h3>
            <Lista puncte={TERMENE} className="mt-7" />
          </div>
          <Captura
            src="/img/app-calendar.webp"
            alt="Calendarul din CourtSight: termenele lunii, cu o zi marcată pentru conflict între două orașe"
          />
        </div>

        {/* Ilustrația 2: fișa dosarului. Pe desktop, captura trece în stânga. */}
        <div className="mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div className="min-w-0 lg:order-2">
            <h3 className="text-2xl leading-snug">Fiecare dosar, la zi, într-o singură fișă</h3>
            <Lista puncte={DOSAR} className="mt-7" />
          </div>
          <div className="min-w-0 lg:order-1">
            <Captura
              src="/img/app-dosar.webp"
              alt="Fișa unui dosar în CourtSight: următorul termen, ultima verificare, părțile și soluția ultimului termen"
            />
          </div>
        </div>

        {/* Restul, pe scurt. */}
        <ul className="mt-20 grid gap-px overflow-hidden rounded-card border border-hairline-ink bg-hairline-ink md:grid-cols-3">
          {GRUPE.map((g) => (
            <li key={g.titlu} className="flex min-w-0 flex-col bg-ink-2 p-7 sm:p-8">
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-semibold text-lime">{g.titlu}</span>
                <span className="text-sm text-on-ink-faint">{g.nota}</span>
              </p>
              <Lista puncte={g.puncte} className="mt-6" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
