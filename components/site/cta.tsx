import { EarlyAccess } from "@/components/site/early-access";
import { MeshDrift } from "@/components/site/mesh-drift";
import { Split } from "@/components/site/split";
import { CONTACT } from "@/lib/contact";

/* Finalul paginii, pe shaderul mărcii: aici duc toate butoanele „Cere acces”
   (bara de sus, eroul). Formularul de cerere stă direct în secțiune. */
export function Cta() {
  return (
    <section className="cta" id="acces" data-nav="dark">
      <MeshDrift className="cta-stage" preset="brand" cursor startAt={31}>
        <div className="cta-veil" />
      </MeshDrift>
      <div className="cta-in">
        <Split className="serif">Încearcă CourtSight pe dosarele tale.</Split>
        <p className="rv">
          Ne lași datele, te contactăm și îți deschidem contul. Dosarele le aduci din Excel din prima
          zi.
        </p>
        <EarlyAccess />
        <p className="cta-contact rv">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span aria-hidden="true">·</span>
          <a href={`tel:${CONTACT.telefonHref}`}>{CONTACT.telefon}</a>
          <span className="prog">{CONTACT.program}</span>
        </p>
      </div>
    </section>
  );
}
