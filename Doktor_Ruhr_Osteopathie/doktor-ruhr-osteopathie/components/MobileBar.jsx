"use client";

import { PRACTICE } from "@/lib/siteData";
import { toTelHref } from "@/lib/format";

export function MobileBar() {
  return (
    <div className="mobileBar" role="navigation" aria-label="Schnellaktionen">
      <a className="btn mobileBarBtn" href={toTelHref(PRACTICE.phone)}>
        Anrufen
      </a>
      <a className="btn btnPrimary mobileBarBtn" href={PRACTICE.bookingHref}>
        {PRACTICE.bookingLabel}
      </a>
    </div>
  );
}


