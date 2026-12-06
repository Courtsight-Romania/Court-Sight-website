/* Alerta internă: cine a completat formularul de pe site.
 *
 * Cererea se salvează întâi în fișierul de cereri (lib/cereri.ts); emailul vine
 * abia după și e a doua copie. Dacă Resend e jos sau cheia lipsește, cererea nu
 * se pierde, doar nu ne mai anunță nimeni (și scrie asta în jurnalul
 * serviciului). Dacă fișierul n-a mers, emailul e singura copie: de aceea
 * funcția spune dacă a plecat.
 *
 * Aceeași cheie și același expeditor ca aplicația (`alerte@courtsight.ro`,
 * domeniu verificat în Resend). „Reply” răspunde direct omului care a scris.
 *
 * Variabile de mediu:
 *   RESEND_API_KEY        — obligatorie, altfel alerta nu pleacă
 *   ALERTA_CERERI_CATRE   — destinatari, separați prin virgulă (implicit contact@courtsight.ro)
 *   EMAIL_EXPEDITOR       — implicit „CourtSight <alerte@courtsight.ro>” */

import { CONTACT } from "@/lib/contact";

export type CerereSite = {
  nume: string;
  email: string;
  telefon?: string | null;
  organizatie?: string | null;
  interes?: string | null;
};

const URL_RESEND = "https://api.resend.com/emails";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Numele vine de la un necunoscut; subiectul nu are voie să conțină rânduri noi. */
function pentruSubiect(s: string): string {
  return s.replace(/[\r\n\t]+/g, " ").slice(0, 80);
}

export function compuneAlerta(c: CerereSite, la: Date = new Date()) {
  const cand = la.toLocaleString("ro-RO", {
    timeZone: "Europe/Bucharest",
    dateStyle: "long",
    timeStyle: "short",
  });
  const rânduri: [string, string][] = [
    ["Nume", c.nume],
    ["Email", c.email],
    ["Telefon", c.telefon || "—"],
    ["Organizație", c.organizatie || "—"],
    ["Ce l-ar ajuta", c.interes || "—"],
    ["Trimisă", cand],
  ];

  const subiect = `Cerere nouă pe site: ${pentruSubiect(c.nume)}${
    c.organizatie ? ` (${pentruSubiect(c.organizatie)})` : ""
  }`;

  const text =
    rânduri.map(([k, v]) => `${k}: ${v}`).join("\n") +
    "\n\nRăspunde la acest email ca să-i scrii direct.";

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#033825">
<p style="margin:0 0 16px">Cineva a completat formularul de pe courtsight.ro.</p>
<table cellpadding="6" style="border-collapse:collapse">
${rânduri
  .map(
    ([k, v]) =>
      `<tr><td style="color:#5b6b63;padding-right:16px">${escapeHtml(k)}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:16px 0 0;color:#5b6b63">Răspunde la acest email ca să-i scrii direct.</p>
</div>`;

  return { subiect, text, html };
}

/* Întoarce `true` doar dacă Resend a primit emailul. */
export async function trimiteAlertaCerere(c: CerereSite): Promise<boolean> {
  const cheie = process.env.RESEND_API_KEY?.trim();
  if (!cheie) {
    console.warn("alerta cerere: RESEND_API_KEY lipsește, emailul nu pleacă.");
    return false;
  }

  const catre = (process.env.ALERTA_CERERI_CATRE || CONTACT.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const de = process.env.EMAIL_EXPEDITOR?.trim() || "CourtSight <alerte@courtsight.ro>";
  const { subiect, text, html } = compuneAlerta(c);

  try {
    const res = await fetch(URL_RESEND, {
      method: "POST",
      headers: { Authorization: `Bearer ${cheie}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: de, to: catre, reply_to: c.email, subject: subiect, text, html }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("alerta cerere: Resend a răspuns", res.status, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("alerta cerere:", error);
    return false;
  }
}
