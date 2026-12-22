import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import { site } from "@/lib/site";
import UpcomingEvents from "@/components/home/UpcomingEvents";

export default function HomePage() {
  return (
    <>
      <section className="wrap hero home-hero">
        <div className="home-hero-copy">
          <p className="home-eyebrow"><span aria-hidden="true" /> Community health, rooted in Ghana</p>
          <h1>Care that comes closer to home.</h1>
          <p className="lead">
            We bring free, practical primary health care to underserved communities—with care shaped around
            pregnant women, older adults, fisherfolk, farmers and people facing barriers to access.
          </p>
          <div className="btn-row home-hero-actions">
            <Link href="/get-involved" className="btn btn-primary">
              Get involved <span aria-hidden="true">→</span>
            </Link>
            <Link href="/what-we-do" className="btn btn-ghost">
              Explore our work
            </Link>
          </div>
          <div className="home-hero-note">
            <span className="home-note-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 21s-8-4.7-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.3-8 11-8 11Z" />
                <path d="M12 9v6M9 12h6" />
              </svg>
            </span>
            <span>Free care. Local outreach. Human-first support.</span>
          </div>
        </div>

        <div className="home-hero-art" aria-hidden="true">
          <div className="home-art-glow" />
          <div className="home-art-orbit home-art-orbit-one" />
          <div className="home-art-orbit home-art-orbit-two" />
          <div className="home-art-center">
            <span className="home-art-cross"><i /><i /></span>
            <span className="home-art-center-label">DELLA<br />FOUNDATION</span>
          </div>
          <div className="home-art-card home-art-card-top">
            <span className="home-art-icon home-art-icon-heart">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20.8 8.7c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />
              </svg>
            </span>
            <span><strong>Care, made accessible</strong><small>Support for every community</small></span>
          </div>
          <div className="home-art-card home-art-card-bottom">
            <span className="home-art-icon home-art-icon-pulse">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 12h4l2.2-6 4.2 12 2.2-6H21" />
              </svg>
            </span>
            <span><strong>Health, beyond a visit</strong><small>Screening · maternal care · follow-up</small></span>
          </div>
          <span className="home-art-dot home-art-dot-one" />
          <span className="home-art-dot home-art-dot-two" />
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

      <section className="section home-cta">
        <div className="wrap home-cta-inner">
          <div className="home-cta-copy">
            <p className="home-cta-eyebrow">Good care takes all of us</p>
            <h2>Help bring care closer to home.</h2>
            <p>
              Your time, partnership or support can help make free community health services more accessible.
              Find the way that feels right for you.
            </p>
          </div>
          <div className="home-cta-actions">
            <Link href="/get-involved" className="btn btn-teal">
              Get involved <span aria-hidden="true">→</span>
            </Link>
            <Link href="/support" className="home-cta-secondary">
              Support a community event <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="home-cta-decoration" aria-hidden="true" />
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
