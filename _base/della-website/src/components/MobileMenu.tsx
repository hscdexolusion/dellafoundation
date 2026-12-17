"use client";

import Link from "next/link";
import { useRef } from "react";
import { site } from "@/lib/site";

export default function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  return (
    <details className="menu" ref={menuRef}>
      <summary aria-label="Open menu">
        <span />
      </summary>
      <nav aria-label="Mobile">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </Link>
        ))}
        <Link href="/contact" onClick={closeMenu}>
          Get in touch
        </Link>
      </nav>
    </details>
  );
}
