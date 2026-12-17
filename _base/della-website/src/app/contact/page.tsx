import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Della Foundation.",
};

export default function ContactPage() {
  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Contact us</h1>
      <div className="contact-grid" style={{ marginTop: 36 }}>
        <div>
          <p className="lead" style={{ marginBottom: 40 }}>
            Contact the team for questions about outreach, partnerships, volunteering or support.
          </p>
          <div className="details">
            <div className="k">Email</div>
            <div>{site.contact.email}</div>
            <div className="k">Phone</div>
            <div>{site.contact.phone}</div>
            <div className="k">Address</div>
            <div>{site.contact.address}</div>
            <div className="k">Office hours</div>
            <div>{site.contact.hours}</div>
          </div>
          <p style={{ marginTop: 32 }}>
            {site.socials.map((name, i) => (
              <span key={name}>
                <span className="link">{name}</span>
                {i < site.socials.length - 1 ? <span>&nbsp;&nbsp;</span> : null}
              </span>
            ))}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
