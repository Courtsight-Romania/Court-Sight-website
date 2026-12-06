/* Unde se păstrează cererile din formularul de pe site: un fișier pe serverul
 * nostru, un rând JSON pe cerere (JSON Lines), adăugat la final.
 *
 * Site-ul nu mai depinde de nicio bază de date. Până la 06.12.2026 cererile
 * mergeau în Supabase-ul v1 de pe courtsight-prod, oprit la trecerea pe v2
 * (30.11.2026); de atunci formularul dădea eroare la toată lumea.
 *
 * Fișierul e creat cu drepturi 0600, deci îl citește doar contul serviciului
 * (și root). Dosarul trebuie să existe și să fie al contului serviciului; nu-l
 * creăm noi, ca un drum greșit în configurare să dea eroare, nu un dosar nou
 * într-un loc neașteptat.
 *
 * Variabilă de mediu:
 *   CERERI_FISIER — drumul absolut al fișierului, de ex. /var/lib/courtsight-site/cereri.jsonl */

import { appendFile } from "node:fs/promises";
import type { CerereSite } from "@/lib/alerta-cerere";

export type CerereSalvata = CerereSite & {
  id: string;
  primita_la: string;
  /* Momentul bifării consimțământului: dovada cerută de GDPR. */
  consimtamant_la: string;
  sursa: "site";
};

export async function salveazaCerere(c: CerereSalvata): Promise<void> {
  const fisier = process.env.CERERI_FISIER?.trim();
  if (!fisier) throw new Error("CERERI_FISIER lipsește din mediu");
  await appendFile(fisier, JSON.stringify(c) + "\n", { encoding: "utf8", mode: 0o600 });
}
