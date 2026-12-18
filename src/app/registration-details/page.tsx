import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Registration details",
  description: "The legal registration details of Della Foundation.",
};

export default function RegistrationPage() {
  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Registration details</h1>
      <p className="lead">
        Official registration information is not published on this page. Please <Link href="/contact">contact the foundation</Link> for verified details.
      </p>
    </section>
  );
}
