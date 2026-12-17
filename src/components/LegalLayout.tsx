import { site } from "@/lib/site";

export type LegalSection = { id: string; heading: string; paragraphs: string[] };

export default function LegalLayout({
  title,
  intro,
  sections,
}: {
  title: string;
  intro?: string;
  sections: LegalSection[];
}) {
  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">{title}</h1>
      {intro ? <p className="lead" style={{ marginBottom: 24 }}>{intro}</p> : null}
      <p className="muted" style={{ fontSize: 17, marginBottom: 40 }}>
        Last updated: [date to confirm]
      </p>
      <div className="legal-note">{site.legalDraftNote}</div>
      <div className="legal">
        <nav className="legal-toc" aria-label="On this page">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.heading}
            </a>
          ))}
        </nav>
        <div>
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="legal-section">
              <h3>{s.heading}</h3>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
