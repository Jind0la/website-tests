import { PageIntro } from "@/components/PageIntro";

export const metadata = { title: "Der Arzt · Doktor Ruhr" };

export default function DerArztPage() {
  return (
    <>
      <PageIntro
        title="Der Arzt"
        lead="Dr. med. J. Klein-Soetebier – osteopathischer Arzt. Mir sind Zeit, Zuhören und ein respektvoller Umgang wichtig."
        image="/media/arzt.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="card pad">
              <b>Was mir wichtig ist</b>
              <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.8 }}>
                Eine gute Behandlung beginnt mit einem guten Gespräch. Ich nehme
                mir Zeit für Anamnese und Untersuchung – und wir entscheiden
                gemeinsam, was im Einzelfall sinnvoll ist.
              </p>
              <p className="muted" style={{ margin: "14px 0 0", lineHeight: 1.8 }}>
                Schwerpunktbereiche der Praxis sind u. a. Säuglinge/Kinder,
                Schwangerschaft sowie Atlas/Kopfgelenk im Rahmen osteopathischer
                Behandlung.
              </p>
            </div>
            <div className="card pad">
              <b>Qualifikation (Auszug)</b>
              <ul className="muted" style={{ margin: "10px 0 0", paddingLeft: 18, lineHeight: 1.8 }}>
                <li>Arzt</li>
                <li>Osteopathischer Arzt (D.O. / DAAO)</li>
                <li>Manuelle Medizin / osteopathische Verfahren</li>
                <li>Termine nach Vereinbarung</li>
              </ul>
              <p className="muted small" style={{ margin: "10px 0 0" }}>
                (Details können wir redaktionell 1:1 aus der bestehenden Seite
                übernehmen.)
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


