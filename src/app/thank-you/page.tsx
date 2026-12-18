import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

const messages: Record<string, string> = {
  contact: "Your message has reached the team. We will reply as soon as we can.",
  interest: "Thank you for your interest in volunteering, partnering with, or supporting Della Foundation. Your request has reached the team, and we will be in touch with next steps.",
  newsletter: "Your subscription is confirmed. Thank you for staying connected with Della Foundation.",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; status?: string }>;
}) {
  const { from, status } = await searchParams;

  const expired = from === "newsletter" && status === "failed";
  const message = expired
    ? "This confirmation link has expired or was already used. You can subscribe again from the home page."
    : messages[from ?? ""] ?? "Thank you for getting in touch. Your message has reached the team.";

  return (
    <section className="centre wrap" style={{ minHeight: 640, paddingTop: 72, paddingBottom: 96 }}>
      <div className="thanks-tick" aria-hidden="true">
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#002060" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 style={{ fontSize: 72 }}>{expired ? "This link has expired." : "Thank you."}</h1>
      <p className="lead">{message}</p>
      <div className="btn-row">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/about" className="btn btn-ghost">
          Read about us
        </Link>
      </div>
    </section>
  );
}
