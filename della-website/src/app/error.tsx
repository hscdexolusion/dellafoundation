"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="wrap centre" style={{ minHeight: 640, paddingTop: 72, paddingBottom: 96 }}>
      <div className="thanks-tick" aria-hidden="true">
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M12 7v6M12 17h.01" fill="none" stroke="#002060" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
      <h1 style={{ fontSize: 52 }}>Something went wrong on our side.</h1>
      <p className="lead">Sample text: try again in a moment. If the problem continues, contact the team.</p>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/contact" className="btn btn-ghost">
          Contact us
        </Link>
      </div>
    </section>
  );
}
