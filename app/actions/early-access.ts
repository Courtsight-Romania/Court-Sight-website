"use server";

import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { z } from "zod";
import { trimiteAlertaCerere } from "@/lib/alerta-cerere";
import { salveazaCerere } from "@/lib/cereri";

/* Server Action pentru formularul de cerere de probă (fost „acces timpuriu”).
 *
 * Cererea se scrie într-un fișier pe serverul nostru (lib/cereri.ts), apoi
 * pleacă alerta pe email (lib/alerta-cerere.ts). Avem deci două copii: fișierul
 * și emailul. Dacă fișierul nu merge, emailul devine singura copie, așa că îl
 * așteptăm și spunem „trimis” doar dacă a plecat. Dacă nu merge niciunul,
 * omul primește eroarea și adresa de email, iar câmpurile completate rămân.
 */

const Schema = z.object({
  nume: z.string().trim().min(2, "Scrie numele tău.").max(120),
  email: z.string().trim().toLowerCase().email("Adresa de email nu pare validă.").max(180),
  /* Opțional. Acceptăm orice scriere obișnuită (+40, spații, puncte,
     liniuțe, paranteze), dar cerem cel puțin 9 cifre: mai puțin nu e un
     număr la care să putem suna. */
  telefon: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === "" || (/^[+\d\s().\-/]+$/.test(v) && v.replace(/\D/g, "").length >= 9), {
      message: "Numărul de telefon nu pare complet.",
    })
    .optional(),
  organizatie: z.string().trim().max(160).optional().or(z.literal("")),
  interes: z.string().trim().max(60).optional().or(z.literal("")),
  consimtamant: z.literal("on", {
    message: "Avem nevoie de acordul tău ca să te putem contacta.",
  }),
  /* Câmp-capcană: invizibil pentru oameni, completat de roboți.

     Acceptă orice valoare la validare, intenționat. Dacă l-am respinge aici,
     robotul ar primi o eroare — adică exact indiciul că a fost prins, pe care
     l-ar folosi ca să reîncerce cu câmpul gol. Decizia se ia după parsare, iar
     răspunsul e identic cu cel primit de un om.

     Are și un efect practic: unele managere de parole completează automat
     câmpurile numite „website". Un om în situația asta ar fi fost respins fără
     să vadă vreun mesaj, pentru că eroarea ar fi apărut pe un câmp ascuns. */
  website: z.string().optional(),
});

/* Câmpurile pe care formularul le pune la loc după o eroare. React golește
   formularul după fiecare trimitere; fără ele, omul ar scrie totul din nou. */
const CAMPURI = ["nume", "email", "telefon", "organizatie", "interes", "consimtamant"] as const;

export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const EROARE_TRIMITERE = "Ceva n-a mers la trimitere. Încearcă din nou sau scrie-ne pe email.";

export async function submitEarlyAccess(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const brut = Object.fromEntries(formData);
  const values: Record<string, string> = {};
  for (const k of CAMPURI) {
    const v = brut[k];
    if (typeof v === "string") values[k] = v.slice(0, 200);
  }

  const parsed = Schema.safeParse(brut);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { ok: false, errors, values };
  }

  // Robotul a completat capcana: îi confirmăm fără să scriem nimic.
  if (parsed.data.website) return { ok: true };

  const cerere = {
    nume: parsed.data.nume,
    email: parsed.data.email,
    telefon: parsed.data.telefon || null,
    organizatie: parsed.data.organizatie || null,
    interes: parsed.data.interes || null,
  };
  const acum = new Date().toISOString();

  try {
    await salveazaCerere({
      id: randomUUID(),
      primita_la: acum,
      consimtamant_la: acum,
      sursa: "site",
      ...cerere,
    });
  } catch (error) {
    console.error("cerere: nu s-a putut salva în fișier:", error);
    // Emailul e acum singura copie: îl așteptăm.
    if (await trimiteAlertaCerere(cerere)) return { ok: true };
    return { ok: false, message: EROARE_TRIMITERE, values };
  }

  // Emailul pleacă după răspuns: omul nu așteaptă după Resend, iar o eroare
  // acolo nu-i strică cererea, care e deja salvată.
  after(() => trimiteAlertaCerere(cerere));
  return { ok: true };
}
