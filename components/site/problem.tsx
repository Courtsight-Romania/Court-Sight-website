import { Container, Section, SectionHeader } from "@/components/site/ui/primitives";
import { ShaderFundal } from "@/components/site/shader-fundal";
import { VarianteVii } from "@/components/site/variante-vii";

/* Trei fapte structurale, nu trei procente inventate. Ordinea urmează
   durerea avocatului (vezi Personas din wiki): întâi urmărirea dosarelor pe
   care le are deja, apoi dosarele noi, apoi felul în care e scris numele.
   Fiecare e verificabil direct în portalul instanțelor sau în documentația
   serviciului public — nu avem nevoie de statistici de piață ca să arătăm
   că problema e reală. */

const FACTS = [
  {
    figure: "0",
    unit: "notificări de la portal",
    title: "Nimeni nu te anunță când se mută un termen",
    body: "Portalul instanțelor arată un dosar când îl ceri. Nu ține o listă cu dosarele tale și nu te anunță când apare un termen nou, o amânare sau o soluție. Afli doar dacă verifici — dosar cu dosar, în fiecare zi.",
  },
  {
    figure: "~250",
    unit: "de instanțe",
    title: "Un dosar nou poate apărea oriunde în țară",
    body: "Căutarea după nume pe portal te pune să alegi întâi instanța. Ca să afli dacă un client a fost dat în judecată, ar trebui să repeți căutarea instanță cu instanță.",
  },
  {
    figure: "Ș",
    unitRaw: "≠ Ş",
    title: "Același client, scris în cinci feluri",
    body: "Diacritice corecte și vechi, cu virgulă sau cu cedilă, forme juridice scrise oricum. Pentru o căutare care compară șiruri de caractere, sunt persoane diferite.",
  },
];

export function Problem() {
  return (
    <Section tone="ink" className="overflow-hidden">
      {/* 35%: secțiunea are mult text și un widget în care se scrie, deci
          fundalul trebuie să rămână fundal. */}
      <ShaderFundal className="pointer-events-none absolute inset-0 -z-10 opacity-35" />

      <Container className="relative py-20 sm:py-28">
        <SectionHeader
          tone="ink"
          eyebrow="Problema"
          title="Dosarele sunt publice. Urmărirea lor e de mână."
          lead="Pentru un cabinet cu zeci de dosare în mai multe orașe, asta înseamnă verificări pe portal în fiecare zi, un Excel ținut la zi și riscul ca un termen mutat sau o soluție să treacă neobservate. Iar un dosar nou pe numele unui client nu-l găsești decât dacă știi unde să-l cauți."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-card border border-hairline-ink bg-hairline-ink md:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.title} className="flex min-w-0 flex-col bg-ink-2 p-7 sm:p-8">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-5xl leading-none font-semibold tracking-[-0.03em] text-lime">
                  {f.figure}
                </span>
                <span className="text-sm text-on-ink-faint">{f.unit ?? f.unitRaw}</span>
              </p>
              <h3 className="mt-6 text-lg leading-snug">{f.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-on-ink-muted">{f.body}</p>
            </li>
          ))}
        </ul>

        {/* Proba, imediat după cifra „Ș ≠ Ş”. Cardul de deasupra spune că
            portalul tratează cele două scrieri ca litere diferite; aici
            vizitatorul verifică singur, cu numele clientului lui. */}
        <div className="mt-8">
          <VarianteVii />
        </div>
      </Container>
    </Section>
  );
}
