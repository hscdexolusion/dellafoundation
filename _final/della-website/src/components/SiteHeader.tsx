import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="site-head">
      <div className="nav">
        <div className="wrap">
          <Link href="/" aria-label={`${site.name} home`}>
            <img src="/logo.png" alt={site.name} className="logo" width={149} height={54} />
          </Link>
          <nav className="nav-links" aria-label="Main">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <Link href="/contact" className="btn btn-primary desktop-cta">
              Get in touch
            </Link>
            <details className="menu">
              <summary aria-label="Open menu">
                <span />
              </summary>
              <nav aria-label="Mobile">
                {site.nav.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
                <Link href="/contact">Get in touch</Link>
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
