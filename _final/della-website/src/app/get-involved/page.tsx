import type { Metadata } from "next";
import Link from "next/link";
import InterestForm from "@/components/InterestForm";
import { site, type InterestValue } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Volunteer, partner with, or support Della Foundation.",
};

export default async function GetInvolvedPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const defaultInterest = site.interests.find((i) => i.value === type)?.value as InterestValue | undefined;

  return (
    <>
      <section className="wrap" style={{ padding: "72px 0 56px" }}>
        <h1 className="page-title">Get involved</h1>
        <p className="lead">Sample text: the three ways to take part, and what each one asks of you.</p>
      </section>
      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="opts">
          <div className="opt">
            <h3>Volunteer</h3>
            <p className="muted">Sample text: what volunteers do and how much time it takes.</p>
            <Link href="/get-involved?type=volunteer#interest" className="btn btn-primary">
              Express interest
            </Link>
          </div>
          <div className="opt">
            <h3>Partner</h3>
            <p className="muted">Sample text: how organisations can work with the foundation.</p>
            <Link href="/get-involved?type=partner#interest" className="btn btn-primary">
              Express interest
            </Link>
          </div>
          <div className="opt">
            <h3>Support</h3>
            <p className="muted">Sample text: how supporters can help, and when donations open.</p>
            <Link href="/get-involved?type=support#interest" className="btn btn-primary">
              Express interest
            </Link>
          </div>
        </div>
      </section>
      <section id="interest" className="wrap" style={{ paddingBottom: 110, scrollMarginTop: 40 }}>
        <div style={{ maxWidth: 720 }}>
          <h2>Tell us how you would like to help</h2>
          <p className="muted" style={{ marginBottom: 32 }}>
            We will reply with next steps. Donations are not taken through this form.
          </p>
          <InterestForm defaultInterest={defaultInterest} />
        </div>
      </section>
    </>
  );
}
