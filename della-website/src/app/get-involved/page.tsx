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
        <p className="lead">Help expand free health care through local service, trusted partnerships and sustainable support.</p>
      </section>
      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="opts">
          <div className="opt">
            <h3>Volunteer</h3>
            <p className="muted">Support community mobilization, health education, outreach follow-up or administrative work, in line with the volunteer code of conduct.</p>
            <Link href="/get-involved?type=volunteer#interest" className="btn btn-primary">
              Express interest
            </Link>
          </div>
          <div className="opt">
            <h3>Partner</h3>
            <p className="muted">Work with us as a health provider, referral hospital, district assembly, training institution, community leader or equipment supplier.</p>
            <Link href="/get-involved?type=partner#interest" className="btn btn-primary">
              Express interest
            </Link>
          </div>
          <div className="opt">
            <h3>Support</h3>
            <p className="muted">Support grants, corporate sponsorship, individual or diaspora giving, or donations of equipment, reagents and consumables.</p>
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
