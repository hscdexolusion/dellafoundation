import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="plate">
              <img src="/logo.png" alt={site.name} />
            </span>
          </div>
          <div>
            <h3>Pages</h3>
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Legal</h3>
            {site.legalLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <span style={{ display: "block", marginBottom: 12, fontSize: 16 }}>{site.contact.email}</span>
            <span style={{ display: "block", marginBottom: 12, fontSize: 16 }}>{site.contact.phone}</span>
            <span style={{ display: "block", marginBottom: 12, fontSize: 16 }}>{site.contact.address}</span>
          </div>
        </div>
        <div className="foot-base">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
