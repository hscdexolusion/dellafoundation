"use client";

import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "della-intro-seen";

export default function IntroVideo() {
  const [open, setOpen] = useState(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.sessionStorage.getItem(SESSION_KEY) === "true") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setOpen(true);

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (open) skipButtonRef.current?.focus();
  }, [open]);

  const closeIntro = () => {
    window.sessionStorage.setItem(SESSION_KEY, "true");
    document.body.style.overflow = "";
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
