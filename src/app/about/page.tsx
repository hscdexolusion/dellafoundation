import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who Della Foundation is, what it believes in, and the people behind it.",
};

export default function AboutPage() {
  return (
    <>
      <section className="wrap about-intro" style={{ padding: "72px 0 0" }}>
        <h1 className="page-title">About Della Foundation</h1>
        <p className="lead">
          The idea behind DELLA FOUNDATION was born out of an experience I had during my clinical internship.
          During one of my clinical rotations, a pregnant woman who was approaching her expected date of delivery reported to the ultrasound department for a scan. To our surprise, upon further interaction, we discovered that it was her first ultrasound examination since the beginning of her pregnancy, despite being in her third trimester.
          The sonographer, seeking to understand why she had not had an ultrasound examination earlier in her pregnancy, asked her a few questions. With some hesitation, she responded in Twi: "Sika nni hɔ," meaning, "There is no money."
        </p>
        <p className="lead">
          Her response was simple, but it carried a profound message.
          The ultrasound examination was subsequently performed, including an assessment of the foetal anatomy, which revealed foetal hydronephrosis.
          As an intern, this experience left me with several unanswered questions. How many pregnant women in underserved communities are unable to access routine ultrasound examinations because they cannot afford them? How many conditions could be identified earlier if financial barriers did not stand in the way of essential diagnostic services?
        </p>
        <p className="lead">
          Beyond this experience, other concerns continued to emerge.
          A student nurse shared observations about the increasing number of students presenting with elevated blood pressure, raising concerns about hypertension among young people. The health challenges of the elderly population also remain a concern, while sexually transmitted infections continue to pose significant public health challenges.
          These experiences, observations and conversations gradually broadened my understanding of the healthcare gaps within our communities.
          I began to realise that access to healthcare goes beyond the availability of health facilities. Affordability, awareness, early detection and timely intervention are equally important in ensuring that individuals receive the care they need.
        </p>
        <p className="lead">
          It was these experiences and reflections that inspired the decision to establish DELLA FOUNDATION.
          The foundation is envisioned as a platform committed to addressing identified gaps in healthcare delivery, promoting health education, encouraging preventive healthcare practices and improving access to essential health services, particularly among underserved and vulnerable populations.
          Although the initial inspiration came from an experience within medical imaging, the vision extends beyond a single healthcare specialty. It embraces a broader commitment to improving health outcomes and making a meaningful difference in the lives of individuals and communities.
        </p>
        <p className="lead">
          DELLA FOUNDATION is more than a name; it is a response to a need, a commitment to service and a vision inspired by the belief that access to quality healthcare should not be determined by one's financial circumstances.
        </p>
        <p className="about-founder">
          <strong>Founder: Nyamuame Delight Kodzo</strong>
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
            Meet our founder and manager. Profiles for the other founding team members will be added as they are confirmed.
          </p>
          {(() => {
            const featuredRoles = new Set(["Founder", "Manager"]);
            const featuredMembers = site.team.filter((person) => featuredRoles.has(person.role));
            const remainingMembers = site.team.filter((person) => !featuredRoles.has(person.role));

            const renderMember = (person: (typeof site.team)[number], index: number) => (
              <article className="founding-member" key={`${person.role}-${index}`}>
                {person.image ? (
                  <Image
                    className="avatar-profile founding-member-photo"
                    src={person.image}
                    alt={person.name ? `${person.name}, ${person.role}` : person.role}
                    width={280}
                    height={280}
                    style={{ objectPosition: "50% 15%" }}
                  />
                ) : (
                  <div className="avatar avatar-profile" aria-hidden="true">
                    <span aria-hidden="true" />
                  </div>
                )}
                {person.nameParts ? (
                  <h3 className="founding-member-name">
                    {person.nameParts.map((namePart) => (
                      <span key={namePart}>{namePart}</span>
                    ))}
                  </h3>
                ) : person.name ? (
                  <h3>{person.name}</h3>
                ) : null}
                <p className="muted">{person.role}</p>
              </article>
            );

            return (
              <>
                <div className="founding-members featured-founders" aria-label="Founder and manager">
                  {featuredMembers.map(renderMember)}
                </div>
                <div className="founding-members remaining-founders" aria-label="Other founding members">
                  {remainingMembers.map(renderMember)}
                </div>
              </>
            );
          })()}
        </div>
      </section>
    </>
  );
}
