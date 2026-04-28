import Link from "next/link";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Buttons";
import { MobileMenu } from "@/components/MobileMenu";
import { NAV, PRACTICE } from "@/lib/siteData";
import { toTelHref } from "@/lib/format";

function NavLinks() {
  return (
    <nav className="nav" aria-label="Hauptnavigation">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href}>
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="header">
      <Container>
        <div className="headerInner">
          <Link className="brand" href="/">
            <div className="brandTitle">{PRACTICE.name}</div>
            <div className="brandSub">{PRACTICE.subtitle}</div>
          </Link>
          <NavLinks />
          <div className="actions">
            <div className="mobileOnly">
              <MobileMenu />
            </div>
            <ButtonLink href={toTelHref(PRACTICE.phone)}>Anrufen</ButtonLink>
            <ButtonLink href={PRACTICE.bookingHref} variant="primary">
              {PRACTICE.bookingLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}


