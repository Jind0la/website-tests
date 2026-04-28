import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";

function StoryCard({ title, text, image, href }) {
  return (
    <div className="card pad">
      <div className="split" style={{ alignItems: "center" }}>
        <div>
          <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
          <p className="muted" style={{ margin: 0, lineHeight: 1.8 }}>
            {text}
          </p>
          <div className="pillRow" style={{ marginTop: 12 }}>
            <Link className="btn" href={href}>
              Mehr erfahren
            </Link>
          </div>
        </div>
        <div className="heroImg" style={{ borderRadius: 18 }}>
          <Image alt="" src={image} width={980} height={640} />
        </div>
      </div>
    </div>
  );
}

export function HomeStory() {
  return (
    <Section
      title="Zeit. Zuhören. Klarheit."
      desc="Damit Sie sich gut aufgehoben fühlen – vom ersten Gespräch bis zu verständlichen nächsten Schritten."
    >
      <div style={{ display: "grid", gap: 16 }}>
        <StoryCard
          title="Der Arzt"
          text="Eine gute Behandlung beginnt mit einem guten Gespräch. Wir hören zu, untersuchen funktionell und gehen achtsam vor – individuell und im passenden Tempo."
          image="/media/arzt.jpg"
          href="/der-arzt"
        />
        <StoryCard
          title="Praxisphilosophie"
          text="Manchmal fühlt sich etwas „nicht richtig“ an, obwohl Befunde unauffällig sind. Wir suchen nach Zusammenhängen und unterstützen Bewegung, Balance und Wohlbefinden."
          image="/media/praxis.jpg"
          href="/praxisphilosophie"
        />
      </div>
    </Section>
  );
}


