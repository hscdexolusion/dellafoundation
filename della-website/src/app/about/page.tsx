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
          Della Foundation exists to make basic screening, diagnosis and maternal care more accessible
          for people in underserved Ghanaian communities who may face barriers to early and affordable care.
        </p>
      </section>
      <section className="section wrap" style={{ paddingTop: 72 }}>
        <div className="cols3">
          <div>
            <h3>Mission</h3>
            <p className="muted">To deliver free screening, diagnostic services and maternal care to underserved 
                communities and to refer critical individual to where is optimum treatment is given.
             </p>
          </div>
          <div>
            <h3>Vision</h3>
            <p className="muted">A healthier community where early detection and basic health care are free and accessible to everyone.</p>
          </div>
          <div>
            <h3>Values</h3>
            <ul className="muted">
              <li>Patient consent</li>
              <li>Confidentiality and data protection</li>
              <li>Conflict of interest</li>
              <li>Volunteer code of conduct</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <h2>Our founding team</h2>
          <p className="muted" style={{ maxWidth: 720, marginBottom: 24 }}>
            The PDF defines the core management structure. Individual names and photographs will be added when confirmed.
          </p>
          <div className="avatars">
            {site.team.map((person) => (
              <div key={person.role}>
                <div className="avatar avatar-profile" aria-label="Profile photo placeholder" role="img">
                  <span aria-hidden="true" />
                </div>
                <h3>{person.name}</h3>
                <p className="muted">{person.role}</p>
                <ul className="muted" style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 16 }}>
                  {person.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
