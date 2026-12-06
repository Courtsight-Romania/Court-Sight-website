"use client";

import { useActionState, useId } from "react";
import Link from "next/link";
import { submitEarlyAccess, type FormState } from "@/app/actions/early-access";
import { CONTACT } from "@/lib/contact";

/* Formularul de cerere de acces (probă), restilizat în direcția D.
 *
 * Comportamentul e cel de dinainte, neschimbat: același Server Action
 * (app/actions/early-access.ts), aceleași câmpuri și nume (nume, email,
 * telefon, organizatie, interes, capcana `website`, consimtamant), aceeași
 * validare și aceleași mesaje, aceleași stări de succes și de eroare. Când
 * trimiterea nu reușește, sub mesaj apare adresa de email, iar câmpurile
 * completate rămân (acțiunea le întoarce în `values`, puse ca `defaultValue`;
 * React golește formularul după fiecare trimitere și îl reface din ele). */

const INITIAL: FormState = { ok: false };

const INTERESE = [
  "Urmărirea dosarelor și a termenelor",
  "Alerte pe clienții mei",
  "Căutare și verificare",
  "Verificarea firmelor",
  "Organizarea cabinetului",
  "Altceva",
];

function Err({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p className="cf-err" id={id}>
      {children}
    </p>
  );
}

export function EarlyAccess() {
  const [state, action, pending] = useActionState(submitEarlyAccess, INITIAL);
  const id = useId();
  const f = (name: string) => `${id}-${name}`;

  if (state.ok) {
    return (
      <div className="cta-form cf-ok" role="status">
        <p className="k">
          <i aria-hidden="true" />
          Cerere înregistrată
        </p>
        <b>Mulțumim. Te căutăm noi.</b>
        <p>
          Te contactăm ca să-ți deschidem contul de probă. Dacă vrei să vorbim mai repede, scrie-ne
          direct la <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
      </div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form action={action} noValidate className="cta-form" aria-label="Cere acces la CourtSight">
      <div className="cf-grid">
        {state.message && (
          <p className="cf-msg" role="alert">
            {state.message} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        )}

        <div className="cf-f">
          <label htmlFor={f("nume")}>Nume</label>
          <input
            id={f("nume")}
            name="nume"
            autoComplete="name"
            required
            defaultValue={v.nume}
            className="cf-in"
            aria-invalid={!!err.nume}
            aria-describedby={err.nume ? f("nume-e") : undefined}
          />
          <Err id={f("nume-e")}>{err.nume}</Err>
        </div>

        <div className="cf-f">
          <label htmlFor={f("email")}>Email</label>
          <input
            id={f("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v.email}
            className="cf-in"
            aria-invalid={!!err.email}
            aria-describedby={err.email ? f("email-e") : undefined}
          />
          <Err id={f("email-e")}>{err.email}</Err>
        </div>

        <div className="cf-f">
          <label htmlFor={f("telefon")}>
            Telefon <small>(opțional, ca să te putem suna)</small>
          </label>
          <input
            id={f("telefon")}
            name="telefon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="07xx xxx xxx"
            defaultValue={v.telefon}
            className="cf-in"
            aria-invalid={!!err.telefon}
            aria-describedby={err.telefon ? f("telefon-e") : undefined}
          />
          <Err id={f("telefon-e")}>{err.telefon}</Err>
        </div>

        <div className="cf-f">
          <label htmlFor={f("org")}>
            Casă de avocatură sau organizație <small>(opțional)</small>
          </label>
          <input
            id={f("org")}
            name="organizatie"
            autoComplete="organization"
            className="cf-in"
            defaultValue={v.organizatie}
          />
        </div>

        <div className="cf-f full">
          <label htmlFor={f("interes")}>Ce te-ar ajuta cel mai mult?</label>
          {/* `key`: React nu schimbă valoarea implicită a unei liste după montare, deci
              o remontăm când acțiunea întoarce altă alegere (vezi `values`). */}
          <select
            key={v.interes ?? ""}
            id={f("interes")}
            name="interes"
            className="cf-in"
            defaultValue={v.interes ?? ""}
          >
            <option value="">Alege…</option>
            {INTERESE.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>

        {/* capcană pentru roboți — ascunsă vizual și de cititoarele de ecran */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor={f("website")}>Site web</label>
          <input id={f("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="cf-consent">
          <input
            id={f("consim")}
            name="consimtamant"
            type="checkbox"
            required
            defaultChecked={v.consimtamant === "on"}
            aria-invalid={!!err.consimtamant}
            aria-describedby={err.consimtamant ? f("consim-e") : undefined}
          />
          <label htmlFor={f("consim")}>
            Solicit să fiu contactat pentru o probă CourtSight. Datele mele sunt folosite numai pentru
            această cerere, cum descrie <Link href="/confidentialitate">politica de confidențialitate</Link>.
          </label>
        </div>
        <Err id={f("consim-e")}>{err.consimtamant}</Err>

        <button type="submit" disabled={pending} className="btn btn-ink cf-submit">
          {pending ? "Se trimite…" : "Vreau proba gratuită"}
        </button>
      </div>
    </form>
  );
}
