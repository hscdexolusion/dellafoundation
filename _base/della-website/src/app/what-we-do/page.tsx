import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we do",
  description: "The focus areas of Della Foundation, and which of them are active today.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <section className="wrap" style={{ padding: "72px 0 56px" }}>
        <h1 className="page-title">What we do</h1>
        <p className="lead">
          We deliver free primary health care through monthly mobile outreach, moving toward a fixed community
          site as demand and funding grow.
        </p>
      </section>
      <section className="wrap" style={{ paddingBottom: 96 }}>
        {site.focusAreas.map((area) => (
          <div className="row" key={area.name}>
            <h3 style={{ margin: 0 }}>{area.name}</h3>
            <p className="muted">{area.text}</p>
            <span className={`pill ${area.status === "Active" ? "pill-active" : "pill-soon"}`}>{area.status}</span>
          </div>
        ))}
      </section>
    </>
  );
}
