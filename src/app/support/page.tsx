import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support an event",
  description: "Ways to support Della Foundation community health events.",
};

export default function SupportPage() {
  return (
    <section className="wrap support-page" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Support a community health event</h1>
      <p className="lead">
        Your contribution helps Della Foundation bring free health services to underserved communities.
      </p>
      <p className="legal-note" role="note">
        Sample details are shown below and will be replaced with confirmed payment information. Please do not send funds
        using these sample details.
      </p>
      <div className="support-methods">
        <article className="support-method">
          <h2>Mobile Money (MoMo)</h2>
          <dl className="support-details">
            <div><dt>Network</dt><dd>Sample network (to be confirmed)</dd></div>
            <div><dt>Number</dt><dd>000 000 0000 (sample only)</dd></div>
            <div><dt>Account name</dt><dd>Della Foundation (sample recipient)</dd></div>
          </dl>
        </article>
        <article className="support-method">
          <h2>Bank transfer</h2>
          <dl className="support-details">
            <div><dt>Bank</dt><dd>Sample bank (to be confirmed)</dd></div>
            <div><dt>Account name</dt><dd>Della Foundation (sample recipient)</dd></div>
            <div><dt>Account number</dt><dd>0000000000 (sample only)</dd></div>
            <div><dt>Branch</dt><dd>To be confirmed</dd></div>
          </dl>
        </article>
        <article className="support-method">
          <h2>GoFundMe</h2>
          <dl className="support-details">
            <div><dt>Campaign</dt><dd>Della Foundation community health outreach (sample title)</dd></div>
            <div><dt>Campaign link</dt><dd>To be added once the campaign is available</dd></div>
          </dl>
        </article>
      </div>
      <div className="support-contact">
        <h2>Would you like to support another way?</h2>
        <p className="muted">
          Contact us if you would like to discuss in-kind donations, partnerships, or another way to help.
        </p>
        <a
          className="btn btn-primary"
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Supporting a Della Foundation event")}`}
        >
          Email us about supporting
        </a>
      </div>
    </section>
  );
}
