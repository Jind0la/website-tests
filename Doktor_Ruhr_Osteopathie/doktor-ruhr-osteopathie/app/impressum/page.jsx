import { PageIntro } from "@/components/PageIntro";
import { PRACTICE } from "@/lib/siteData";

export const metadata = { title: "Impressum · Doktor Ruhr" };

export default function ImpressumPage() {
  return (
    <>
      <PageIntro
        title="Impressum"
        lead="Pflichtangaben nach § 5 TMG / § 18 MStV (Template). Bitte die markierten Stellen ergänzen."
        image="/media/praxis.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="card pad">
            <h2 className="sectionTitle">Anbieter</h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              {PRACTICE.name}
              <br />
              {PRACTICE.address}
              <br />
              Telefon: {PRACTICE.phone}
              <br />
              E‑Mail: {PRACTICE.email}
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Verantwortlich für den Inhalt
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              {PRACTICE.name} (Anschrift wie oben)
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Berufsrechtliche Angaben (bitte ergänzen)
            </h2>
            <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
              <li>Berufsbezeichnung: Arzt (verliehen in: [bitte ergänzen])</li>
              <li>Zuständige Ärztekammer: [bitte ergänzen]</li>
              <li>Zuständige Aufsichtsbehörde: [bitte ergänzen]</li>
              <li>Berufsordnung: [Link/Bezeichnung bitte ergänzen]</li>
              <li>USt-IdNr. (falls vorhanden): [bitte ergänzen]</li>
            </ul>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Haftungshinweis
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung
              für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten
              sind ausschließlich deren Betreiber verantwortlich.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


