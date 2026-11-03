import { SearchDemo } from "@/components/site/search-demo";
import { SolutionTaburi } from "@/components/site/solution-taburi";
import { CaseNumber, Container, Section, SectionHeader } from "@/components/site/ui/primitives";
import { cn } from "@/lib/utils";

/* Tot ce rezolvă produsul, pe scurt, în patru file. Ordinea filelor urmează
   durerea avocatului: dosarele pe care le are deja pe rol, apoi căutarea,
   apoi firma de pe partea cealaltă, apoi munca de cabinet. Fiecare card
   descrie o funcție care e în producție; nimic din roadmap. */

function MockSearch() {
  const rows = [
    { n: "1234/117/2024", c: "Tribunalul Cluj", r: "Pârât" },
    { n: "876/3/2023", c: "Tribunalul București", r: "Reclamant" },
    { n: "4512/211/2022", c: "Judecătoria Cluj-Napoca", r: "Pârât" },
  ];
  return (
    <div className="mt-6 space-y-px overflow-hidden rounded-[0.5rem] border border-hairline">
      {rows.map((r) => (
        <div
          key={r.n}
          className="flex items-center justify-between gap-3 bg-paper px-3 py-2.5 text-[0.8125rem]"
        >
          <CaseNumber className="text-fg">{r.n}</CaseNumber>
          <span className="min-w-0 flex-1 truncate text-fg-faint">{r.c}</span>
          <span className="shrink-0 rounded-[0.25rem] border border-hairline px-1.5 py-0.5 text-[0.6875rem] text-fg-muted">
            {r.r}
          </span>
        </div>
      ))}
    </div>
  );
}

function MockAlert() {
  return (
    <div className="mt-6 rounded-[0.5rem] border border-verde/40 bg-verde/[0.06] p-3.5">
      <p className="eyebrow flex items-center gap-2 text-verde">
        <span aria-hidden className="size-1.5 rounded-full bg-verde" />
        Dosar nou
      </p>
      <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-fg">
        <span className="font-medium">ALFA CONSTRUCT SRL</span> apare ca pârât într-un dosar
        înregistrat ieri.
      </p>
      <p className="tnum mt-1.5 text-[0.8125rem] text-fg-muted">
        3021/117/2026 · Tribunalul Cluj · pretenții
      </p>
    </div>
  );
}

function MockTimeline() {
  const stages = [
    { label: "Fond", court: "Tribunalul Cluj", state: "done" },
    { label: "Apel", court: "Curtea de Apel Cluj", state: "current" },
    { label: "Recurs", court: "—", state: "future" },
  ];
  return (
    <ol className="mt-6 space-y-0">
      {stages.map((s, i) => (
        <li key={s.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              aria-hidden
              className={cn(
                "mt-1 size-2 shrink-0 rounded-full",
                s.state === "done" && "bg-signal",
                s.state === "current" && "bg-verde",
                s.state === "future" && "border border-hairline-strong bg-paper-2",
              )}
            />
            {i < stages.length - 1 && (
              <span aria-hidden className="my-1 w-px flex-1 bg-hairline" />
            )}
          </div>
          <div className={cn("pb-3.5 text-[0.8125rem]", i === stages.length - 1 && "pb-0")}>
            <p className={cn("font-medium", s.state === "future" ? "text-fg-faint" : "text-fg")}>
              {s.label}
            </p>
            <p className="text-fg-faint">{s.court}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function MockTermen() {
  return (
    <div className="mt-6 rounded-[0.5rem] border border-verde/40 bg-verde/[0.06] p-3.5">
      <p className="eyebrow flex items-center gap-2 text-verde">
        <span aria-hidden className="size-1.5 rounded-full bg-verde" />
        Termen mutat
      </p>
      <p className="mt-2.5 text-[0.8125rem] text-fg">
        <CaseNumber>1234/117/2024</CaseNumber> · Tribunalul Cluj
      </p>
      <p className="tnum mt-1.5 text-[0.8125rem] text-fg-muted">
        <span className="line-through">12 nov., 09:00</span> → 3 dec., 11:30
      </p>
    </div>
  );
}

function MockSimilare() {
  const rows = [
    { l: "Admise", v: 46 },
    { l: "Admise în parte", v: 21 },
    { l: "Respinse", v: 33 },
  ];
  return (
    <div className="mt-6 space-y-2.5">
      {rows.map((r) => (
        <div key={r.l} className="text-[0.8125rem]">
          <div className="flex justify-between text-fg-muted">
            <span>{r.l}</span>
            <span className="tnum">{r.v}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-hairline">
            <div className="h-full rounded-full bg-verde" style={{ width: `${r.v}%` }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-[0.75rem] text-fg-faint">Cifre ilustrative</p>
    </div>
  );
}

const FEATURES = [
  {
    mod: "dosare",
    title: "Dosarele tale, verificate zilnic",
    body: "Le adaugi după număr sau le imporți din Excel. Le verificăm în fiecare zi, mai des când termenul e aproape, și afli când apare un termen nou, mutat sau anulat, o soluție, o cale de atac sau o schimbare de stadiu.",
    mock: <MockTermen />,
  },
  {
    mod: "dosare",
    title: "Agenda de dimineață",
    body: "Un singur email pe zi, nu câte unul pe eveniment: termenele de azi și de mâine, ce s-a schimbat peste noapte și conflictele — două termene la aceeași oră, în orașe diferite. Și notificări pe telefon.",
  },
  {
    mod: "dosare",
    title: "Alertă „ai fost dat în judecată”",
    body: "Pui un nume sub urmărire și ești anunțat când apare un dosar nou în care figurează ca pârât. Uneori afli înainte să sosească citația prin poștă.",
    mock: <MockAlert />,
  },
  {
    mod: "dosare",
    title: "Termenele în calendar",
    body: "În Google Calendar sau, prin link, în Outlook și Apple Calendar, cu tot textul instanței. Lângă ele, mementourile tale: un termen procedural calculat de tine, o întâlnire, o sarcină pentru un coleg.",
  },
  {
    mod: "dosare",
    title: "Alertă pe termenul căii de atac",
    body: "Când apare soluția la fond, primești un semnal să verifici comunicarea și termenul căii de atac. Nu îl calculăm în locul tău: începutul termenului depinde de procedură și de actele comunicate, care nu apar în datele publice. E o alertă de tip „verifică”, niciodată o certitudine.",
    caution: true,
  },
  {
    mod: "cautare",
    title: "Căutare națională după nume",
    body: "Un nume de firmă sau de persoană, căutat dintr-o dată în toate instanțele din țară. Motorul generează singur variantele — ordinea nume/prenume, formele juridice, diacriticele scrise în ambele feluri — și le caută pe toate în paralel.",
    mock: <MockSearch />,
  },
  {
    mod: "cautare",
    title: "Traseu procesual unificat",
    body: "Fond, apel și recurs sunt înregistrări separate, la instanțe diferite. Le legăm într-un singur fir, iar când dosarul urcă în calea de atac îl adăugăm automat la monitorizare.",
    mock: <MockTimeline />,
  },
  {
    mod: "cautare",
    title: "Dosare similare",
    body: "Pentru dosarul tău vezi cum s-au terminat cele cu același obiect, la aceeași instanță: câte admise, admise în parte sau respinse, durata până la pronunțare și exemple cu minuta anonimizată. Orientativ — nu spune cum se termină al tău.",
    mock: <MockSimilare />,
  },
  {
    mod: "cautare",
    title: "Legislație la zi",
    body: "Codurile, Constituția și peste 30 de legi uzuale, în forma în vigoare, verificate în fiecare noapte. Urmărești un articol și primești emailul când se modifică; deciziile noi ale CCR și ÎCCJ apar lângă articolele pe care le ating.",
  },
  {
    mod: "firme",
    title: "Fișa firmei",
    body: "Denumire sau CUI, iar în câteva secunde ai starea fiscală din registrul ANAF, ultimul bilanț cu evoluția pe șase ani și litigiile publice ale firmei din toate instanțele.",
  },
  {
    mod: "firme",
    title: "Insolvență și faliment",
    body: "Verificăm în registrul ONRC și pe portal, la tribunalul sediului: dosarul de insolvență, instanța, următorul termen și, unde există, dovada falimentului — hotărârea sau lichidatorul.",
  },
  {
    mod: "firme",
    title: "Executări și creanțe",
    body: "Din dosarele de pe portal scoatem separat contestațiile la executare, validările de poprire, încuviințările, ordonanțele de plată și cererile cu valoare redusă — cele împotriva firmei și cele pornite de ea.",
  },
  {
    mod: "firme",
    title: "Contracte cu statul",
    body: "Din datele deschise ale achizițiilor publice: câte contracte are firma, ce valoare și ce autorități o plătesc. Util când cauți de unde s-ar putea popri.",
  },
  {
    mod: "cabinet",
    title: "Dosarele pe clienți, pentru toată echipa",
    body: "Dosarele cabinetului grupate pe client și ordonate după urgență. Colegii invitați în aceeași casă văd aceleași dosare și primesc aceleași alerte.",
  },
  {
    mod: "cabinet",
    title: "Raport pentru client",
    body: "Statusul dosarului în limbaj de om, generat din traseul lui, ca PDF sau ca document Word pe care îl modifici înainte să-l trimiți.",
  },
  {
    mod: "cabinet",
    title: "Pontaj și raport de ore",
    body: "Orele pe dosar, pe client sau pe activitate internă. Raportul de ore pentru client, pe perioadă, cu totaluri și, dacă vrei, valoarea după tarifele tale.",
  },
  {
    mod: "cabinet",
    title: "Calculator de taxă de timbru",
    body: "Taxa judiciară de timbru după OUG 80/2013, cu temeiul și calculul arătate pas cu pas, ca să le poți verifica cu legea alături.",
  },
];

/* Cardurile unui mod. Extrase într-o funcție fiindcă se randează de două ori,
   o dată pentru fiecare filă.

   `min-w-0` pe fiecare card nu e ornament: fără el, un element de grilă nu se
   strânge sub lățimea minimă a conținutului — iar numerele de dosar au spațiere
   fixă — deci iese din coloană și e tăiat de `overflow-hidden` al listei.
   Măsurat pe un ecran de 390px: cardul ajungea la 387px într-o coloană de
   350px. */
function Carduri({ mod }: { mod: string }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
      {FEATURES.filter((f) => f.mod === mod).map((f) => (
        <li key={f.title} className="flex min-w-0 flex-col bg-paper-2 p-7 sm:p-8">
          <h3 className="text-xl leading-snug">{f.title}</h3>
          <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-fg-muted">{f.body}</p>
          {f.mock}
          {f.caution && (
            <p className="mt-6 border-l-2 border-verde pl-3.5 text-[0.8125rem] leading-relaxed text-fg-muted">
              Ratarea unui termen de apel e una dintre cele mai frecvente forme de malpraxis.
              Tocmai de aceea nu promitem un calcul exact acolo unde datele nu îl permit.
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Solution() {
  return (
    <Section id="functionalitati" tone="paper-2" className="border-t border-hairline">
      <Container className="py-20 sm:py-28">
        <SectionHeader
          eyebrow="Ce rezolvă"
          title="De la dosarele de pe rol până la firma de pe partea cealaltă."
          lead="Aceeași interogare rulată o dată înseamnă verificare; lăsată pornită, devine sistem de alertă. Peste ea: fișa firmei, dosarele similare, legislația și munca de zi cu zi a cabinetului, într-un singur cont."
        />

        {/* Demo-ul stă ÎNAINTEA listei, nu după: un vizitator care vede motorul
            lucrând paisprezece secunde înțelege mai mult decât din șase
            paragrafe, iar cine vrea detaliile le găsește dedesubt. */}
        <div className="mt-14">
          <SearchDemo />
        </div>

        <div className="mt-16">
          <SolutionTaburi
            file={[
              {
                id: "dosare",
                eticheta: "Dosare și termene",
                nota: "Dosarele pe care le ai deja pe rol, urmărite în locul tău.",
                continut: <Carduri mod="dosare" />,
              },
              {
                id: "cautare",
                eticheta: "Căutare",
                nota: "Când vrei să afli ceva anume, în toată țara.",
                continut: <Carduri mod="cautare" />,
              },
              {
                id: "firme",
                eticheta: "Firme",
                nota: "Cu cine ai de-a face, înainte să semnezi sau să execuți.",
                continut: <Carduri mod="firme" />,
              },
              {
                id: "cabinet",
                eticheta: "Cabinet",
                nota: "Munca de zi cu zi a casei, în același loc.",
                continut: <Carduri mod="cabinet" />,
              },
            ]}
          />
        </div>
      </Container>
    </Section>
  );
}
