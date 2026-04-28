import { PageIntro } from "@/components/PageIntro";
import { PRACTICE } from "@/lib/siteData";

export const metadata = { title: "Datenschutz · Doktor Ruhr" };

export default function DatenschutzPage() {
  return (
    <>
      <PageIntro
        title="Datenschutz"
        lead="Datenschutzhinweise (Template). Bitte Inhalte final prüfen/ergänzen – insbesondere Hosting, Analytics, externe Dienste."
        image="/media/praxis.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="card pad">
            <h2 className="sectionTitle">Verantwortlicher</h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              {PRACTICE.name}
              <br />
              {PRACTICE.address}
              <br />
              E‑Mail: {PRACTICE.email}
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Allgemeine Hinweise
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              Diese Website verarbeitet personenbezogene Daten nur, soweit dies zur
              Bereitstellung der Website, zur Beantwortung von Anfragen oder zur
              Terminorganisation erforderlich ist.
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Kontaktformular
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              Wenn Sie uns über das Formular kontaktieren, werden die von Ihnen
              eingegebenen Daten (z. B. Name, E‑Mail, Nachricht) zur Bearbeitung
              Ihrer Anfrage verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
              DSGVO (vorvertragliche/vertragliche Kommunikation) bzw. Art. 6 Abs. 1
              lit. f DSGVO (berechtigtes Interesse an Kommunikation).
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Server-Logs
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9 }}>
              Beim Aufruf der Website können technisch notwendige Informationen
              (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite) in Server-Logs
              verarbeitet werden. Diese Daten dienen der Sicherheit und dem
              fehlerfreien Betrieb.
            </p>
            <h2 className="sectionTitle" style={{ marginTop: 18 }}>
              Ihre Rechte
            </h2>
            <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
              <li>Auskunft, Berichtigung, Löschung</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Datenübertragbarkeit</li>
              <li>Widerspruch gegen Verarbeitung</li>
              <li>Beschwerde bei einer Aufsichtsbehörde</li>
            </ul>
            <p className="muted small" style={{ margin: "12px 0 0", lineHeight: 1.8 }}>
              Hinweis: Für ein „perfektes“ Datenschutz-Dokument brauche ich noch
              Details zu Hosting (Anbieter/Region), ggf. Termin-Tool, Analytics,
              eingebetteten Karten/Fonts sowie eingesetzten Cookies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


