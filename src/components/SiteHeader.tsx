import Link from "next/link";
import { site } from "@/lib/site";
import HeaderActions from "@/components/HeaderActions";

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
          <HeaderActions />
        </div>
      </div>
    </header>
  );
}
