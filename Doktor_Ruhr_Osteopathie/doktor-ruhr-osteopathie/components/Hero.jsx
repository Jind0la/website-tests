import Image from "next/image";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Buttons";
import { PRACTICE } from "@/lib/siteData";

export function Hero() {
  return (
    <section className="hero">
      <Container>
        <div className="heroGrid">
          <div className="card heroCard">
            <h1 className="heroTitle">Osteopathische Medizin in Bochum</h1>
            <p className="heroLead">
              Wir nehmen uns Zeit – für Säuglinge, Kinder und Erwachsene. In
              ruhiger Atmosphäre klären wir gemeinsam, was im Einzelfall sinnvoll
              ist.
            </p>
            <p className="muted small" style={{ margin: "0 0 14px", lineHeight: 1.6 }}>
              „Krankheit finden kann jeder – Gesundheit (zu) finden ist die Kunst.“
            </p>
            <div className="actions" style={{ marginBottom: 12 }}>
              <ButtonLink href={PRACTICE.bookingHref} variant="primary">
                {PRACTICE.bookingLabel}
              </ButtonLink>
              <ButtonLink href={`tel:${PRACTICE.phone.replace(/\s/g, "")}`}>
                {PRACTICE.phone}
              </ButtonLink>
            </div>
            <div className="pillRow" aria-label="Kurzinfos">
              <span className="pill">{PRACTICE.address}</span>
              <span className="pill">Osteopathischer Arzt · D.O. (DAAO)</span>
              <span className="pill">Atlastherapie · Komplementäre Verfahren</span>
            </div>
          </div>
          <div className="heroImg">
            <Image
              alt="Praxis und Behandlung – Eindrücke"
              src="/media/hero.jpg"
              width={980}
              height={640}
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}


