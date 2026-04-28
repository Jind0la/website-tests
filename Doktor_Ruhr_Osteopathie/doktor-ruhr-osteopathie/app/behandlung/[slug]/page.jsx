import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { Accordion } from "@/components/Accordion";
import { getTreatment } from "@/lib/getTreatment";
import { TREATMENTS } from "@/lib/treatments";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

function List({ items }) {
  return <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

function SupportBox({ title, children }) {
  return (
    <div className="card pad">
      <b>{title}</b>
      <div style={{ marginTop: 10 }}>{children}</div>
    </div>
  );
}

function getTopics(t) {
  return [
    "Typische Anliegen",
    "Ablauf im Termin",
    t?.faqs?.length ? "Häufige Fragen" : null,
    "Kontakt & Termin"
  ].filter(Boolean);
}

export default function BehandlungDetailPage({ params }) {
  const t = getTreatment(params.slug);
  if (!t) notFound();
  const topics = getTopics(t);
  return (
    <>
      <PageIntro title={t.title} lead={t.lead} image={t.image} />
      <section className="section">
        <div className="container">
          <div className="split">
            <SupportBox title="Typische Anliegen">
              <List items={t.concerns || ["Individuelle Beschwerden – wir klären gemeinsam, was im Einzelfall sinnvoll ist."]} />
            </SupportBox>
            <SupportBox title="Auf dieser Seite">
              <List items={topics} />
            </SupportBox>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid2">
            <SupportBox title="Ablauf im Termin">
              <List items={["Ankommen & Gespräch", "Funktionelle Untersuchung", "Achtsame Behandlung", "Verständliche nächste Schritte (ggf. Übungen)"]} />
              <p className="muted small" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
                Aus rechtlichen Gründen: kein Heilversprechen. Bei Warnzeichen bitte ärztlich abklären.
              </p>
            </SupportBox>
            <SupportBox title="Häufige Fragen">
              {t.faqs?.length ? <Accordion items={t.faqs} /> : <p className="muted" style={{ margin: 0, lineHeight: 1.8 }}>Fragen? Schreiben Sie uns – wir antworten zeitnah.</p>}
            </SupportBox>
          </div>
        </div>
      </section>
    </>
  );
}


