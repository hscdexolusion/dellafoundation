import type { ReactNode } from "react";

export default function AuthShell({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="auth">
      <div className="auth-l">
        <div>
          <span style={{ background: "#fff", borderRadius: 40, padding: "14px 28px", display: "inline-block" }}>
            <img src="/logo.png" alt="Della Foundation" style={{ height: 44, display: "block" }} />
          </span>
        </div>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="capsule2" aria-hidden="true" />
      </div>
      <div className="auth-r">{children}</div>
    </div>
  );
}
