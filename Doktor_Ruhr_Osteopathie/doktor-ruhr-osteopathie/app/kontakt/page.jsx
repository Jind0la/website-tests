import { PageIntro } from "@/components/PageIntro";
import { ContactForm } from "@/components/ContactForm";
import { PRACTICE } from "@/lib/siteData";
import { toTelHref } from "@/lib/format";

export const metadata = { title: "Kontakt · Doktor Ruhr" };

export default function KontaktPage() {
  return (
    <>
      <PageIntro
        title="Kontakt & Termin"
        lead="Termine nach Vereinbarung. Schreiben Sie uns oder rufen Sie an – wir melden uns zeitnah zurück."
        image="/media/praxis.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="card pad">
              <b>Kontakt</b>
              <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.8 }}>
                {PRACTICE.address}
                <br />
                Telefon: {PRACTICE.phone}
                <br />
                E‑Mail: {PRACTICE.email}
              </p>
              <div className="pillRow" style={{ marginTop: 12 }}>
                <a className="btn" href={toTelHref(PRACTICE.phone)}>Anrufen</a>
                <a className="btn btnPrimary" href={PRACTICE.bookingHref}>
                  {PRACTICE.bookingLabel}
                </a>
              </div>
              <p className="muted small" style={{ margin: "12px 0 0" }}>
                Debug: Formular-Submit wird in der Konsole geloggt.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}


