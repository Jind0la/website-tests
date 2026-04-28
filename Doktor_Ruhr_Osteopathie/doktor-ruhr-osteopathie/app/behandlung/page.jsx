import { PageIntro } from "@/components/PageIntro";
import { Tiles } from "@/components/Tiles";
import { TREATMENTS } from "@/lib/treatments";

export const metadata = { title: "Behandlung · Doktor Ruhr" };

const items = TREATMENTS.map((t) => ({
  href: `/behandlung/${t.slug}`,
  title: t.title,
  desc: t.lead,
  image: t.image
}));

export default function BehandlungPage() {
  return (
    <>
      <PageIntro
        title="Behandlung"
        lead="Wählen Sie den passenden Bereich. Details zu Ablauf, typischen Anliegen und FAQs finden Sie auf den jeweiligen Unterseiten."
        image="/media/praxis.jpg"
      />
      <section className="section">
        <div className="container">
          <Tiles items={items} />
        </div>
      </section>
    </>
  );
}


