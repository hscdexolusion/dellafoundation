import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import IntroVideo from "@/components/IntroVideo";
import { site } from "@/lib/site";
import UpcomingEvents from "@/components/home/UpcomingEvents";

export default function HomePage() {
  return (
    <>
      <IntroVideo />
      <section className="wrap hero">
        <div>
          <h1>Caring for health, one community at a time.</h1>
          <p className="lead">
            Della Foundation provides free primary health care to underserved communities in Ghana,
            with a focus on pregnant women, older adults, fisherfolk, farmers and people with limited access to care.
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
            <p style={{ maxWidth: 560 }}>
              Volunteer with community outreach, partner with the foundation, or support free health care through funding and in-kind donations.
            </p>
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
            <p>Receive news about mobile outreach days, community impact and upcoming opportunities to take part.</p>
            <p className="muted" style={{ marginTop: 16 }}>
              Please confirm your subscription using the email link within 48 hours. The link expires after that.
            </p>
          </div>
          <SignupForm />
        </div>
      </section>
    </>
  );
}
