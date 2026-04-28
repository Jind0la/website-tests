import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export const metadata = { title: "Download · Doktor Ruhr" };

const downloads = [
  { label: "Infoflyer Osteopathische Arztpraxis", href: "https://www.doktor.ruhr/download/" },
  { label: "Infoflyer Säuglinge & Kinder & Jugendliche", href: "https://www.doktor.ruhr/download/" },
  { label: "Infoflyer Atlastherapie", href: "https://www.doktor.ruhr/download/" },
  { label: "Infoflyer Behandlung in der Schwangerschaft", href: "https://www.doktor.ruhr/download/" },
  { label: "Infoflyer Funktionstrainer / Craniocervikale Therapie", href: "https://www.doktor.ruhr/download/" },
  { label: "Ihre Übungen: Beschreibungen und Bilder", href: "/behandlung/uebungen" },
  { label: "DGMM: Ärztliche manuelle Medizin und Osteopathie", href: "https://www.doktor.ruhr/download/" }
];

export default function DownloadPage() {
  return (
    <>
      <PageIntro
        title="Download"
        lead="Flyer, Links und Übungen – übersichtlich an einem Ort."
        image="/media/hero.jpg"
      />
      <section className="section">
        <div className="container">
          <div className="card pad">
            <ul className="muted" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
              {downloads.map((d) => (
                <li key={d.label}>
                  {d.href.startsWith("/") ? (
                    <Link href={d.href}>{d.label}</Link>
                  ) : (
                    <a href={d.href} target="_blank" rel="noreferrer">
                      {d.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="muted small" style={{ margin: "12px 0 0" }}>
              Hinweis: Die Flyer verlinken aktuell auf den Download-Bereich der
              bestehenden Seite ({`https://www.doktor.ruhr/download/`}). Wenn du
              mir die PDFs gibst, kann ich sie lokal nach `public/downloads/`
              übernehmen.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


