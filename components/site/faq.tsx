import { FaqFx } from "@/components/site/faq-fx";
import { Split } from "@/components/site/split";
import { FAQ } from "@/lib/faq";

/* Întrebările frecvente. Textele vin din lib/faq.ts, aceeași sursă ca datele
   structurate FAQPage din <head>: dacă ar diferi de ce vede omul, Google ar
   trata marcajul drept înșelător. Acordeon cu o singură întrebare deschisă. */
export function Faq() {
  return (
    <section className="faq" id="intrebari" data-nav="light">
      <div className="wrap faq-in">
        <div className="faq-head">
          <p className="idx rv">
            <span className="mono">07</span>Întrebări frecvente
          </p>
          <Split className="h2">
            Ce ne întreabă avocații <em className="it">prima</em> dată.
          </Split>
          <p className="lead rv">
            Majoritatea întrebărilor sunt despre limite: de unde vin datele, cât sunt de proaspete și
            ce nu putem promite.
          </p>
        </div>
        <div className="acc">
          {FAQ.map((item, i) => (
            <div className={i === 0 ? "q rv open" : "q rv"} key={item.q}>
              <h3>
                <button type="button" aria-expanded={i === 0} aria-controls={`faq-a${i}`} id={`faq-q${i}`}>
                  {item.q}
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="a" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <FaqFx />
    </section>
  );
}
