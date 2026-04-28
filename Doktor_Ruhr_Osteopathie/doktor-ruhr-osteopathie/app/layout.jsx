import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileBar } from "@/components/MobileBar";

export const metadata = {
  title: "Dr. med. J. Klein-Soetebier · Osteopathie Bochum",
  description:
    "Arztpraxis für Osteopathie in Bochum. Termine nach Vereinbarung. Säuglinge, Kinder, Erwachsene, Schwangerschaft und Atlastherapie."
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <a className="skipLink" href="#main-content">
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="main-content" className="main">
          {children}
        </main>
        <MobileBar />
        <SiteFooter />
      </body>
    </html>
  );
}


