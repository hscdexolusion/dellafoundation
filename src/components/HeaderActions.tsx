"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "@/components/MobileMenu";

export default function HeaderActions() {
  const isContactPage = usePathname() === "/contact";

  return (
    <div className="nav-right">
      {!isContactPage ? (
        <Link href="/contact" className="btn btn-primary desktop-cta">
          Get in touch
        </Link>
      ) : null}
      <MobileMenu showContactAction={!isContactPage} />
    </div>
  );
}
