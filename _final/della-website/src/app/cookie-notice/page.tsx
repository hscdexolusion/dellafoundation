import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie notice",
  description: "The cookies this website uses and how to change your choice.",
};

export default function CookieNoticePage() {
  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Cookie notice</h1>
      <p className="lead">
        This website uses one essential cookie to remember your choice about cookies. It does not set analytics or
        marketing cookies at launch.
      </p>
      <div className="legal-note" style={{ marginTop: 40 }}>
        {site.legalDraftNote}
      </div>
      <div style={{ marginTop: 40 }}>
        <table className="cookie-table">
          <thead>
            <tr>
              <th>Cookie</th>
              <th>Purpose</th>
              <th>Type</th>
              <th>Lasts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>della_consent</td>
              <td>Remembers whether you accepted all cookies or only essential cookies</td>
              <td>Essential</td>
              <td>12 months</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 40 }}>
        To change your choice, delete the della_consent cookie in your browser settings. The banner will appear again on
        your next visit.
      </p>
    </section>
  );
}
