import Link from "next/link";
import { connection } from "next/server";
import { formatWhen } from "@/lib/format";
import { listPublished, type Post } from "@/lib/posts";

/** Shows the next two upcoming events on the home page. Renders nothing when there are none or the database is unavailable. */
export default async function UpcomingEvents() {
  await connection(); // Always read the latest events, not a saved copy from build time.

  let events: Post[] = [];
  try {
    events = (await listPublished("event", "upcoming")).slice(0, 2);
  } catch {
    return null;
  }
  if (events.length === 0) return null;

  return (
    <section className="section home-events">
      <div className="wrap">
        <div className="home-events-head">
          <h2>Coming up</h2>
          <Link href="/events" className="link">
            See all events and outreaches
          </Link>
        </div>
        <div className="home-events-grid">
          {events.map((event) => (
            <Link key={event.id} href={`/events/${event.slug}`} className="home-event">
              <span className="home-event-date">{event.event_starts_at ? formatWhen(event.event_starts_at) : ""}</span>
              <span className="home-event-title">{event.title}</span>
              {event.location ? <span className="home-event-location">{event.location}</span> : null}
              <span className="home-event-summary">{event.summary}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
