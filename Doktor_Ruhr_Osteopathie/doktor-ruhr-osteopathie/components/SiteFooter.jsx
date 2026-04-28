import Link from "next/link";
import { Container } from "@/components/Container";
import { NAV, PRACTICE } from "@/lib/siteData";

export function SiteFooter() {
  return (
    <footer className="footer">
      <Container>
        <div className="footerGrid">
          <div>
            <div className="brandTitle">{PRACTICE.name}</div>
            <p className="muted" style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
              {PRACTICE.address}
              <br />
              Telefon: {PRACTICE.phone} · E‑Mail: {PRACTICE.email}
            </p>
            <p className="muted small" style={{ margin: "10px 0 0" }}>
              Aus rechtlichen Gründen liegt in der Benennung beispielhafter
              Anwendungsgebiete kein Heilversprechen.
            </p>
          </div>
          <div>
            <div className="footerLinks" aria-label="Footer Links">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
              <Link href="/impressum">Impressum</Link>
              <Link href="/datenschutz">Datenschutz</Link>
            </div>
            <p className="muted small" style={{ margin: "12px 0 0" }}>
              © 2014–2025 {PRACTICE.name}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}


