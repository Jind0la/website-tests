"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { NAV } from "@/lib/siteData";

function useMenuItems() {
  return useMemo(() => NAV, []);
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const items = useMenuItems();

  function toggle() {
    console.log("[ui] mobile menu toggle", !open);
    setOpen((v) => !v);
  }

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button className="iconBtn" type="button" onClick={toggle} aria-expanded={open} aria-controls="mobile-menu">
        Menü
      </button>
      {open ? (
        <div className="mobileOverlay" id="mobile-menu">
          <button className="mobileBackdrop" type="button" onClick={close} aria-label="Overlay schließen" />
          <div className="mobileSheet card" role="dialog" aria-modal="true">
            <div className="mobileSheetHead">
              <b>Navigation</b>
              <button className="iconBtn" type="button" onClick={close}>
                Schließen
              </button>
            </div>
            <div className="mobileLinks" aria-label="Mobile Navigation">
              {items.map((n) => (
                <Link key={n.href} href={n.href} onClick={close} className="mobileLink">
                  {n.label}
                </Link>
              ))}
              <Link href="/impressum" onClick={close} className="mobileLink">
                Impressum
              </Link>
              <Link href="/datenschutz" onClick={close} className="mobileLink">
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}


