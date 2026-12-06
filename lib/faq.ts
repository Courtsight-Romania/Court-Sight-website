/** Sursa unică pentru FAQ: alimentează și secțiunea vizibilă, și datele
 *  structurate `FAQPage` din <head>. Dacă textele diferă între ele, Google
 *  tratează marcajul ca înșelător — de aceea stau într-un singur loc. */
export const FAQ = [
  {
    q: "De unde vin datele?",
    a: "Din serviciul public al portalului instanțelor (sistemul ECRIS), care expune dosarele aflate pe rol: părțile, termenele, soluțiile pronunțate și căile de atac declarate. Pentru jurisprudență folosim ReJust, care publică textul integral anonimizat al hotărârilor motivate. Sunt surse oficiale, deschise, pe care nu le modificăm — doar le interogăm mai bine.",
  },
  {
    q: "Cât de proaspete sunt informațiile?",
    a: "Dosarele cu termen viitor le verificăm zilnic: portalul instanțelor se actualizează o dată pe noapte, așa că mai des nu ar aduce nimic nou. Pe cele fără termen stabilit le verificăm la două zile, iar pe cele încheiate o dată pe săptămână. Oricând poți cere o verificare pe loc, cu „Verifică acum”. Când portalul e indisponibil — și se întâmplă — servim ultima variantă din memorie și marcăm explicit că datele pot fi neactualizate. Preferăm să spunem asta decât să afișăm o informație veche ca și cum ar fi de acum.",
  },
  {
    q: "Calculați exact termenul de apel?",
    a: "Nu, și nu vom face asta. Începutul termenului depinde de procedură și de actele comunicate, iar data comunicării nu există în datele publice. Ce putem face este să detectăm momentul în care apare soluția și să te anunțăm, ca să verifici comunicarea și termenul. Orice sistem care îți afișează o zi exactă pe baza datelor publice îți vinde o certitudine pe care nu o are.",
  },
  {
    q: "Pot vedea actele din dosar?",
    a: "Nu prin noi. Cererea de chemare în judecată, întâmpinarea, probele și expertizele nu sunt disponibile în datele publice — se accesează doar prin dosarul electronic, cu autorizare separată pentru fiecare dosar. Nu construim roboți care se autentifică în locul tău. Ce putem face este să preiei tu documentul, cu accesul pe care îl ai deja, iar noi să automatizăm prelucrarea lui.",
  },
  {
    q: "Ce se întâmplă cu datele clienților mei?",
    a: "Semnăm un acord de prelucrare a datelor cu fiecare client, găzduim în Uniunea Europeană și aplicăm retenție scurtă asupra rezultatelor de căutare care nu au fost selectate — pentru că acelea conțin date despre terți care nu au nicio legătură cu tine. Modelul e construit în jurul dosarelor pe care le urmărești efectiv, nu în jurul colectării nediscriminate.",
  },
  {
    q: "Se sincronizează cu Google Calendar?",
    a: "Da, opțional. Din Setări îți conectezi contul Google, iar CourtSight creează calendare separate — câte unul pentru fiecare avocat din cabinet — și scrie în ele termenele dosarelor urmărite. Cerem acces numai la calendarele create de noi: nu vedem și nu modificăm restul agendei tale. Poți deconecta oricând, iar calendarele create de noi se șterg. Detaliile sunt în politica de confidențialitate, la secțiunea despre datele din contul Google. Pentru Apple Calendar sau Outlook există abonament ICS.",
  },
  {
    q: "Pot să-l încerc?",
    a: "Da. CourtSight e deja folosit de case de avocatură. Îți deschidem o probă gratuită de 14 zile, fără card, cu toate funcțiile planului Pro. Lasă-ne datele în formular și te contactăm ca să-ți facem contul; dosarele le poți importa din Excel din prima zi.",
  },
  {
    q: "Cât costă?",
    a: "Avem mai multe planuri, după câte dosare urmărește cabinetul și de ce funcții are nevoie. Îți spunem prețul potrivit când vorbim; până atunci, ai 14 zile de probă gratuită, fără card și fără obligații.",
  },
] as const;
