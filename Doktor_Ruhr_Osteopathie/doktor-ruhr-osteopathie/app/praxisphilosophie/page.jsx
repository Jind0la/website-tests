import { PageIntro } from "@/components/PageIntro";

export const metadata = { title: "Praxisphilosophie · Doktor Ruhr" };

export default function PraxisphilosophiePage() {
  return (
    <>
      <PageIntro
        title="Praxisphilosophie"
        lead="Gesundheit (zu) finden ist die Kunst. Wir betrachten den Menschen ganzheitlich – und suchen nach funktionellen Zusammenhängen, die im Alltag spürbar sind."
        image="/media/philosophie.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="card pad">
            <p className="muted" style={{ margin: 0, lineHeight: 1.8 }}>
              Manche Beschwerden sind im Alltag sehr präsent, obwohl Befunde
              unauffällig sind. Dann lohnt es sich, Funktion und Bewegung als
              Ganzes zu betrachten. Ziel ist, Belastbarkeit zu unterstützen und
              Ihnen verständliche nächste Schritte an die Hand zu geben.
            </p>
            <p className="muted" style={{ margin: "14px 0 0", lineHeight: 1.8 }}>
              Wichtig: Die genannten Beispiele dienen der Orientierung. Es
              handelt sich nicht um ein Heilversprechen; im Einzelfall ist eine
              ärztliche Abklärung entscheidend.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


