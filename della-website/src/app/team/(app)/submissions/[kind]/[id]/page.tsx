import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTeamMember } from "@/lib/team-auth";
import { audit, getSubmission, isKind, isUuid } from "@/lib/team-data";
import { formatWhen, typeLabel } from "@/lib/format";
import { saveNoteAction, setHandledAction } from "@/app/team/actions";

export const metadata: Metadata = { title: "Submission" };

export default async function SubmissionPage({ params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  if (!isKind(kind) || !isUuid(id)) notFound();

  const member = await requireTeamMember();
  const row = await getSubmission(kind, id);
  if (!row) notFound();

  // Opening a submission is recorded, so the team can see who read personal details and when.
  await audit(member.userId, "view_submission", `${kind}:${id}`);

  return (
    <>
      <Link href="/team/submissions" className="back">
        Back to submissions
      </Link>

      <div className="head-row">
        <h2>{row.name}</h2>
        <span className="tag tag-type">{typeLabel(kind, row.interest)}</span>
        {row.handled ? <span className="tag tag-done">Handled</span> : <span className="tag tag-new">New</span>}
      </div>
      <p className="muted" style={{ fontSize: 17, margin: 0 }}>
        Received {formatWhen(row.created_at)}
        {row.handled_at ? `. Handled ${formatWhen(row.handled_at)}` : ""}
      </p>

      <div className="detail">
        <div className="panel">
          <h3>Message</h3>
          <div className="msg msg-body">{row.message}</div>
        </div>

        <div className="panel">
          <h3>Details</h3>
          <div className="kv">
            <div className="k">Email</div>
            <div>
              <a href={`mailto:${row.email}`}>{row.email}</a>
            </div>
            <div className="k">Consent</div>
            <div>Privacy policy agreed</div>
            <div className="k">Status</div>
            <div>{row.handled ? "Handled" : "New"}</div>
          </div>

          <div style={{ marginTop: 28 }}>
            <a className="btn btn-primary btn-block stack-gap" href={`mailto:${row.email}`}>
              Reply by email
            </a>
            <form action={setHandledAction}>
              <input type="hidden" name="kind" value={kind} />
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="handled" value={row.handled ? "0" : "1"} />
              <button type="submit" className={`btn btn-block ${row.handled ? "btn-ghost" : "btn-teal"}`}>
                {row.handled ? "Mark as new" : "Mark as handled"}
              </button>
            </form>
          </div>

          <div style={{ marginTop: 30 }}>
            <form action={saveNoteAction}>
              <input type="hidden" name="kind" value={kind} />
              <input type="hidden" name="id" value={id} />
              <label className="field-lbl" htmlFor="note">
                Internal note (only the team can see this)
              </label>
              <textarea id="note" name="note" className="input-el area" defaultValue={row.note ?? ""} maxLength={2000} />
              <button type="submit" className="btn btn-ghost" style={{ marginTop: 14 }}>
                Save note
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
