"use client";

import { useEffect } from "react";

const IDLE_LIMIT_MS = 30 * 60 * 1000;
const EVENTS = ["mousemove", "keydown", "click", "scroll", "touchstart"] as const;

/** Signs the team member out after 30 minutes without any activity on the page. */
export default function IdleLogout() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const logout = async () => {
      try {
        await fetch("/team/sign-out", { method: "POST", credentials: "same-origin" });
      } finally {
        window.location.href = "/team/sign-in?reason=idle";
      }
    };

    const reset = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(logout, IDLE_LIMIT_MS);
    };

    for (const event of EVENTS) window.addEventListener(event, reset, { passive: true });
    reset();
    return () => {
      if (timer) clearTimeout(timer);
      for (const event of EVENTS) window.removeEventListener(event, reset);
    };
  }, []);

  return null;
}
