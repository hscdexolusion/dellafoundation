"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COOKIE_NAME = "della_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hasChoice = document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE_NAME}=`));
    setVisible(!hasChoice);
  }, []);

  function choose(value: "all" | "essential") {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_NAME}=${value}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie choice">
      <p>
        We use one essential cookie to remember your choice. Read our{" "}
        <Link href="/cookie-notice" className="inline-link">
          cookie notice
        </Link>
        .
      </p>
      <div className="btns">
        <button type="button" className="btn btn-primary" onClick={() => choose("all")}>
          Accept all
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => choose("essential")}>
          Only essential
        </button>
      </div>
    </div>
  );
}
