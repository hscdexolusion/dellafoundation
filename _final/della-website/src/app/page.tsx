import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import { site } from "@/lib/site";
import UpcomingEvents from "@/components/home/UpcomingEvents";

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>Caring for health, one community at a time.</h1>
          <p className="lead">
            Sample text: two or three sentences that explain what the foundation does and who it serves. Replace with
            approved copy.
          </p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-primary">
              Get in touch
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Read about us
            </Link>
          </div>
        </div>
        <div className="capsule" aria-hidden="true">
          <span>Sample image</span>
        </div>
      </section>

      <UpcomingEvents />

      <section className="section wrap">
        <h2>What we do</h2>
        <div className="cols3" style={{ marginTop: 36 }}>
          {site.focusAreas.slice(0, 3).map((area) => (
            <div key={area.name}>
              <h3>{area.name}</h3>
              <p className="muted">{area.text}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 32 }}>
          <Link href="/what-we-do" className="link">
            See all focus areas
          </Link>
        </p>
      </section>

      <section className="section navy-band">
        <div className="wrap band">
          <div>
            <h2>Get involved</h2>
            <p style={{ maxWidth: 560 }}>Sample text: the ways people can take part, from volunteering to partnering.</p>
          </div>
          <div>
            <Link href="/get-involved" className="btn btn-teal">
              Express interest
            </Link>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap signup">
          <div>
            <h2>Stay updated</h2>
            <p>Sample text: what subscribers will receive and how often.</p>
          </div>
          <SignupForm />
        </div>
      </section>
    </>
  );
}
