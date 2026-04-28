import Link from "next/link";
import { Hero } from "@/components/Hero";
import { HomeStory } from "@/components/HomeStory";
import { Section } from "@/components/Section";
import { Tiles } from "@/components/Tiles";
import { HOME_CARDS, PRACTICE, SECONDARY_PATHS } from "@/lib/siteData";

const HELP_TOPICS = [
  "Säuglinge und Kinder (z. B. KiSS/KIDD, Schädel-/Gesichtsverformungen)",
  "Rücken-, Nacken- und Schulterbeschwerden",
  "Beschwerden vor, während und nach Schwangerschaft",
  "Kopfgelenk-/Atlas-Themen",
  "Kiefergelenk (CMD) und funktionelle Beschwerden",
  "Schmerzen, bei denen bisher keine klare Ursache gefunden wurde"
];

function HelpList() {
  return (
    <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
      {HELP_TOPICS.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section
        title="Schnell zum richtigen Bereich"
        desc="Drei häufige Einstiege – damit Sie in Sekunden wissen, wo Sie weiterklicken."
      >
        <Tiles items={HOME_CARDS} />
        <div className="pillRow" style={{ marginTop: 14 }}>
          {SECONDARY_PATHS.map((p) => (
            <Link key={p.href} className="pill" href={p.href}>
              {p.label}
            </Link>
          ))}
        </div>
      </Section>
      <HomeStory />
      <Section
        title="Wobei wir häufig unterstützen"
        desc="Beispiele – individuell klären wir im Termin, was im Einzelfall sinnvoll ist."
      >
        <div className="card pad">
          <HelpList />
        </div>
      </Section>
      <Section title="So läuft ein Termin ab" desc="Klarheit schafft Vertrauen – und nimmt Druck raus.">
        <div className="grid3">
          <div className="card pad">
            <b>Anamnese & Untersuchung</b>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              Wir hören zu, fragen nach und untersuchen funktionell.
            </p>
          </div>
          <div className="card pad">
            <b>Osteopathische Behandlung</b>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              Manual-therapeutisch, ganzheitlich – in Ihrem Tempo.
            </p>
          </div>
          <div className="card pad">
            <b>Empfehlungen & Übungen</b>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              Praktische Hinweise für den Alltag und ggf. Übungen.
            </p>
          </div>
        </div>
      </Section>
      <Section title="Kontakt" desc="Termine nach Vereinbarung – wir freuen uns auf Ihre Anfrage.">
        <div id="termin-online" className="split">
          <div className="card pad">
            <b>Adresse</b>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              {PRACTICE.address}
              <br />
              Telefon: {PRACTICE.phone}
              <br />
              E‑Mail: {PRACTICE.email}
            </p>
            <div className="pillRow" style={{ marginTop: 12 }}>
              <Link className="btn btnPrimary" href="/kontakt">
                Kontakt & Termin
              </Link>
              <Link className="btn" href={`tel:${PRACTICE.phone.replace(/\s/g, "")}`}>
                Anrufen
              </Link>
            </div>
          </div>
          <div className="card pad">
            <b>Kurzer Hinweis</b>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              Aus rechtlichen Gründen: Die genannten Beispiele dienen der Orientierung und
              sind kein Heilversprechen. Im Einzelfall ist eine ärztliche Abklärung entscheidend.
            </p>
            <p className="muted small" style={{ margin: "10px 0 0" }}>
              Inhalte/Struktur orientieren sich an{" "}
              <a href="https://www.doktor.ruhr/" target="_blank" rel="noreferrer">
                doktor.ruhr
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}


