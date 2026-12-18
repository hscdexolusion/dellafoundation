"use client";

import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "della-intro-seen";

export default function IntroVideo() {
  const [open, setOpen] = useState(true);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const previousOverflowRef = useRef<string | null>(null);

  useEffect(() => {
    if (window.sessionStorage.getItem(SESSION_KEY) === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      if (previousOverflowRef.current !== null) {
        document.body.style.overflow = previousOverflowRef.current;
        previousOverflowRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (open) skipButtonRef.current?.focus();
  }, [open]);

  const closeIntro = () => {
    window.sessionStorage.setItem(SESSION_KEY, "true");
    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Introduction video"
    >
      <video
        className="intro-video"
        src="/media/logo-intro.mp4"
        poster="/media/logo-intro-poster.jpg"
        autoPlay
        muted
        playsInline
        onEnded={closeIntro}
        onError={closeIntro}
      />
      <button
        ref={skipButtonRef}
        type="button"
        className="btn btn-primary intro-skip"
        onClick={closeIntro}
      >
        Skip intro
      </button>
    </div>
  );
}
