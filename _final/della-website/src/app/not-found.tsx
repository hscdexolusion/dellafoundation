import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap centre" style={{ minHeight: 640, paddingTop: 72, paddingBottom: 96 }}>
      <div className="not-found-big" aria-hidden="true">
        404
      </div>
      <h1 style={{ fontSize: 52 }}>This page could not be found.</h1>
      <p className="lead">Sample text: the link may be out of date, or the page may have moved.</p>
      <div className="btn-row">
        <Link href="/" className="btn btn-primary">
          Go to home
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact us
        </Link>
      </div>
    </section>
  );
}
