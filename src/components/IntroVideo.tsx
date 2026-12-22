"use client";

import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "della-intro-seen";

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch (error) {
    console.warn("Unable to read intro video state from session storage.", error);
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "true");
  } catch (error) {
    console.warn("Unable to save intro video state to session storage.", error);
  }
}

export default function IntroVideo() {
  const [open, setOpen] = useState(true);
  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  const previousOverflowRef = useRef<string | null>(null);

  useEffect(() => {
    if (hasSeenIntro() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
    if (open) skipLinkRef.current?.focus();
  }, [open]);

  const closeIntro = () => {
    setOpen(false);
    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }
    markIntroSeen();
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
      <a
        ref={skipLinkRef}
        href="/?skipIntro=1"
        className="btn btn-primary intro-skip"
        onClick={(event) => {
          event.preventDefault();
          closeIntro();
        }}
      >
        Skip intro
      </a>
    </div>
  );
}
