import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who Della Foundation is, what it believes in, and the people behind it.",
};

export default function AboutPage() {
  return (
    <>
      <section className="wrap" style={{ padding: "72px 0 0" }}>
        <h1 className="page-title">About Della Foundation</h1>
        <p className="lead">
          Sample text: a short story of why the foundation was started and what it hopes to change.
        </p>
      </section>
      <section className="section wrap" style={{ paddingTop: 72 }}>
        <div className="cols3">
          <div>
            <h3>Mission</h3>
            <p className="muted">Sample text: one or two sentences on the mission.</p>
          </div>
          <div>
            <h3>Vision</h3>
            <p className="muted">Sample text: one or two sentences on the long-term vision.</p>
          </div>
          <div>
            <h3>Values</h3>
            <p className="muted">Sample text: three or four values, each in a short phrase.</p>
          </div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <h2>Our founding team</h2>
          <div className="avatars">
            {site.team.map((person) => (
              <div key={person.initials + person.name}>
                <div className="avatar avatar-initials" aria-hidden="true">
                  {person.initials}
                </div>
                <h3>{person.name}</h3>
                <p className="muted">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
