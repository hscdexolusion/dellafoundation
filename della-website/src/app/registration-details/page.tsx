import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Registration details",
  description: "The legal registration details of Della Foundation.",
};

export default function RegistrationPage() {
  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Registration details</h1>
      <p className="lead">
        Sample text: the details that confirm the foundation's legal status. These must match the official record.
      </p>
      <div className="legal-note" style={{ marginTop: 40 }}>
        {site.legalDraftNote}
      </div>
      <div className="dl" style={{ marginTop: 40 }}>
        <div className="k">Legal name</div>
        <div>{site.name} [confirm the exact legal name]</div>
        <div className="k">Registration number</div>
        <div>[to confirm from the official record]</div>
        <div className="k">Registered address</div>
        <div>[to confirm from the official record]</div>
        <div className="k">Registering authority</div>
        <div>[to confirm]</div>
        <div className="k">Date registered</div>
        <div>[to confirm]</div>
      </div>
    </section>
  );
}
