import { FeaturesFx } from "@/components/site/features-fx";
import { SCREEN_URLS } from "@/components/site/features-urls";
import { Mark } from "@/components/site/logo";
import { Ic } from "@/components/site/sd-icons";
import { Split } from "@/components/site/split";

/* Funcționalitățile: patru pași în stânga, iar în dreapta o fereastră lipită
 * de ecran care schimbă ecranul aplicației după pasul ajuns la mijloc (cu
 * micro-animația lui), recolorează secțiunea și se înclină după cursor.
 *
 * Ecranele se randează de două ori: o dată în fereastra lipită (ecran lat) și
 * o dată sub fiecare pas (telefon și mișcare redusă). CSS-ul arată varianta
 * potrivită, deci nu se mută noduri prin DOM și nimic nu lipsește înainte de
 * JavaScript. Toate ecranele sunt machete cu date ilustrative, ascunse de
 * cititoarele de ecran; textul pașilor spune același lucru. */

const STEPS = [
  {
    h: "Căutare în toată țara",
    p: "Un nume sau un număr de dosar, toate instanțele odată. Cu ș sau ş, cu sau fără diacritice, SRL scris oricum. Rezultatele intră în urmărire dintr-un clic.",
  },
  {
    h: "Alerte",
    p: "Termen nou, mutat sau anulat, soluție, cale de atac. Primești email sau notificare push, iar dimineața, agenda zilei.",
  },
  {
    h: "Calendar",
    p: "Toate termenele într-un singur calendar, cu zilele cu conflicte marcate. Google Calendar se sincronizează direct; Outlook și Apple Calendar, prin abonament ICS.",
  },
  {
    h: "Cabinet",
    p: "Dosarele grupate pe clienți și pe avocați, aceleași pentru toți colegii din casă.",
  },
];

/* Noiembrie 2026 începe duminică; calendarul pornește de luni, ca aplicația. */
const EV: Record<number, string[]> = { 4: ["09:00"], 5: ["11:00", "13:00"], 10: ["09:00"], 11: ["09:30"], 26: ["08:30"] };
const CELLS = [
  ...[26, 27, 28, 29, 30, 31].map((d) => ({ d, out: true })),
  ...Array.from({ length: 30 }, (_, i) => ({ d: i + 1, out: false })),
  ...[1, 2, 3, 4, 5, 6].map((d) => ({ d, out: true })),
];

function Watch({ on = false }: { on?: boolean }) {
  return (
    <span className={on ? "w on" : "w"}>
      <span className="w-off">Urmărește</span>
      {on && (
        <span className="w-on">
          <Ic name="check" />
          Urmărit
        </span>
      )}
    </span>
  );
}

/* Randat în starea finală (fără JavaScript se vede tot); scenele din
   features-fx.ts pornesc de la zero când ecranul ajunge în vedere. */
function Screen({ k, on = false }: { k: number; on?: boolean }) {
  const cls = on ? "scr go on" : "scr go";
  if (k === 0)
    return (
      <div className={cls} data-k={0}>
        <div className="s1">
          <div className="s1-bar">
            <Ic name="search" />
            <span className="s1-q" data-type="Ștefănescu Maria">
              Ștefănescu Maria
            </span>
            <i className="caret" />
            <span className="b-app pri sm">Caută</span>
          </div>
          <div className="s1-vars">
            <span className="mono k">Scrieri căutate</span>
            <i className="on">Ștefănescu</i>
            <i className="on">Ştefănescu</i>
            <i className="on">Stefanescu</i>
            <i className="on">Maria Ștefănescu</i>
          </div>
          <div className="s1-meta">
            <span className="tag mono">Exemplu</span>
            <b>3 dosare</b>
            <span>· toate instanțele</span>
          </div>
          <div className="s1-rows">
            <div className="r">
              <div>
                <b className="mono">5132/299/2024</b>
                <span>Judecătoria Sectorului 1 · Fond · partaj judiciar</span>
              </div>
              <time className="soon">
                2 dec. 2026<small>10:00 · C12</small>
              </time>
              <Watch on />
            </div>
            <div className="r">
              <div>
                <b className="mono">812/117/2025</b>
                <span>Tribunalul Cluj · Fond · pretenții</span>
              </div>
              <time>fără termen viitor</time>
              <Watch />
            </div>
            <div className="r">
              <div>
                <b className="mono">4410/2/2023</b>
                <span>Curtea de Apel București · Apel · litigii de muncă</span>
              </div>
              <time>fără termen viitor</time>
              <Watch />
            </div>
          </div>
        </div>
      </div>
    );
  if (k === 1)
    return (
      <div className={cls} data-k={1}>
        <div className="s2">
          <div className="mail">
            <div className="mail-h">
              <span className="pm">
                <Mark className="mk" />
              </span>
              <div>
                <b>Agenda de dimineață</b>
                <span>CourtSight · azi, 07:00</span>
              </div>
            </div>
            <p className="mail-k mono">Azi și mâine</p>
            <div className="mr">
              <time className="mono">11:00</time>
              <div>
                <b>Dosarul Gamma — răspundere delictuală</b>
                <span className="mono">1287/117/2023 · Tribunalul Cluj · C2</span>
              </div>
            </div>
            <p className="mail-k mono">Peste noapte</p>
            <div className="mr">
              <i className="pill lime">Termen nou</i>
              <div>
                <b>Alfa vs. Beta</b>
                <span className="mono">4521/3/2024 · 10 nov. 2026, 09:00</span>
              </div>
            </div>
            <div className="mr">
              <i className="pill">Soluție</i>
              <div>
                <b>Amână cauza</b>
                <span className="mono">38001/3/2017 · Tribunalul București</span>
              </div>
            </div>
            <div className="mr">
              <i className="pill">Dosar nou</i>
              <div>
                <b>SC Alfa SRL apare ca parte</b>
                <span className="mono">2009/233/2025 · Judecătoria Galați</span>
              </div>
            </div>
          </div>
          <div className="phone">
            <div className="ph-top">
              <span className="mono">09:41</span>
              <i />
            </div>
            <p className="ph-date">joi, 5 noiembrie</p>
            <div className="pn n1">
              <span className="pm">
                <Mark className="mk" />
              </span>
              <div>
                <p>
                  <b>CourtSight</b>
                  <time>acum</time>
                </p>
                <b>Termen nou</b>
                <span>4521/3/2024 · 10 nov., 09:00</span>
              </div>
            </div>
            <div className="pn n2">
              <span className="pm">
                <Mark className="mk" />
              </span>
              <div>
                <p>
                  <b>CourtSight</b>
                  <time>2 min</time>
                </p>
                <b>Cale de atac declarată</b>
                <span>1287/117/2023 · Apel</span>
              </div>
            </div>
            <div className="pn n3">
              <span className="pm">
                <Mark className="mk" />
              </span>
              <div>
                <p>
                  <b>CourtSight</b>
                  <time>1 h</time>
                </p>
                <b>Dosar nou pe numele clientului</b>
                <span>SC Alfa SRL · Judecătoria Galați</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (k === 2)
    return (
      <div className={cls} data-k={2}>
        <div className="s3">
          <div className="cal">
            <div className="cal-h">
              <b>Noiembrie 2026</b>
              <div className="seg">
                <span>Zi</span>
                <span>Săpt.</span>
                <span className="on">Lună</span>
                <span>Agendă</span>
              </div>
            </div>
            <div className="cal-g">
              {["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"].map((h) => (
                <div className="dh" key={h}>
                  {h}
                </div>
              ))}
              {CELLS.map((c, i) => {
                const dc = ["d"];
                if (c.out) dc.push("out");
                if (!c.out && c.d === 5) dc.push("today", "conf", "sel");
                return (
                  <div className={dc.join(" ")} key={i}>
                    <span>{c.d}</span>
                    {!c.out &&
                      EV[c.d]?.map((t) => (
                        <span className="ev" key={t}>
                          {t}
                        </span>
                      ))}
                  </div>
                );
              })}
            </div>
            <p className="cal-f">
              6 termene în luna afișată · <b>1 zi cu conflicte</b>
            </p>
          </div>
          <div className="cal-day">
            <p className="cd-h">Joi, 5 noiembrie</p>
            <div className="conf">
              <i className="pill red">! Zi cu conflict</i>
              <p>Termene în orașe diferite: Baia Mare și Cluj-Napoca.</p>
            </div>
            <div className="ce">
              <time className="mono">11:00</time>
              <div>
                <span>Termen de judecată</span>
                <b className="mono">1287/117/2023</b>
                <em>Dosarul Gamma · Tribunalul Cluj · C2</em>
              </div>
            </div>
            <div className="ce">
              <time className="mono">13:00</time>
              <div>
                <span>Termen de judecată</span>
                <b className="mono">355/100/2025</b>
                <em>Dosarul Gamma · Tribunalul Maramureș</em>
              </div>
            </div>
            <div className="sync-row">
              <span className="dot g" />
              Google Calendar
              <span className="dot o" />
              Outlook
              <span className="dot a" />
              Apple · ICS
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div className={cls} data-k={3}>
      <div className="s4">
        <div className="s4-h">
          <div>
            <b>Dosare</b>
            <span>Grupate după client, cu ce cere atenție primul</span>
          </div>
          <div className="seg s4seg">
            <span data-v="mine">Ale mele</span>
            <span className="on" data-v="all">
              Tot cabinetul
            </span>
          </div>
        </div>
        <div className="s4-f">
          <span className="chip on">
            Toate <b>6</b>
          </span>
          <span className="chip">Andreea V.</span>
          <span className="chip">Mihai T.</span>
          <span className="chip">Ioana R.</span>
        </div>
        <div className="grp">
          <p className="gh">
            <b>SC Alfa SRL</b>
            <span>2 dosare · Andreea V.</span>
          </p>
          <div className="cr2">
            <div>
              <b>Alfa vs. Beta — litigiu comercial</b>
              <span className="mono">4521/3/2024 · Tribunalul București · Fond</span>
            </div>
            <time className="soon">10 nov.</time>
          </div>
          <div className="cr2">
            <div>
              <b>Contestație la executare</b>
              <span className="mono">2009/233/2025 · Judecătoria Galați · Fond</span>
            </div>
            <time className="soon">11 nov.</time>
          </div>
        </div>
        <div className="grp all-only">
          <p className="gh">
            <b>Dosarul Gamma</b>
            <span>2 dosare · Mihai T.</span>
          </p>
          <div className="cr2">
            <div>
              <b>Acțiune în răspundere delictuală</b>
              <span className="mono">1287/117/2023 · Tribunalul Cluj · Fond</span>
            </div>
            <time className="warn">5 nov.</time>
          </div>
          <div className="cr2">
            <div>
              <b>Apel</b>
              <span className="mono">355/100/2025 · Tribunalul Maramureș</span>
            </div>
            <time className="warn">5 nov.</time>
          </div>
        </div>
        <div className="grp all-only">
          <p className="gh">
            <b>Beta Construct SRL</b>
            <span>1 dosar · Ioana R.</span>
          </p>
          <div className="cr2">
            <div>
              <b>Ordonanță de plată</b>
              <span className="mono">77/62/2026 · Tribunalul Brașov</span>
            </div>
            <time>26 nov.</time>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="features" id="functionalitati" data-nav="light">
      <div className="wrap">
        <div className="feat-head">
          <p className="idx rv">
            <span className="mono">03</span>Funcționalități
          </p>
          <Split className="h2">
            Tot ce se mișcă în dosare, într-un <em className="it">singur</em> loc.
          </Split>
        </div>
        <div className="feat">
          <div className="steps">
            {STEPS.map((s, i) => (
              <article className={i === 0 ? "step on" : "step"} data-k={i} key={s.h}>
                <p className="st-n mono">
                  0{i + 1} / 04
                </p>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                <div className="st-slot" aria-hidden="true">
                  <Screen k={i} />
                </div>
              </article>
            ))}
          </div>
          <div className="stage-col" aria-hidden="true">
            <div className="stage">
              <div className="rail">
                <i className="on" />
                <i />
                <i />
                <i />
              </div>
              <div className="win">
                <div className="win-bar">
                  <i />
                  <i />
                  <i />
                  <span className="mono win-url">{SCREEN_URLS[0]}</span>
                </div>
                <div className="win-body">
                  {[0, 1, 2, 3].map((k) => (
                    <Screen k={k} key={k} on={k === 0} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FeaturesFx />
    </section>
  );
}
