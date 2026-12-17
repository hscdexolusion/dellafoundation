import type { Metadata } from "next";
import "./team.css";

export const metadata: Metadata = {
  title: "Team area",
  robots: { index: false, follow: false },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <div className="team-root">{children}</div>;
}
