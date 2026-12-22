# Della Foundation website

The public website for Della Foundation, built from the approved UI design.

Stack: Next.js 16 (App Router), React 19, TypeScript, Supabase (PostgreSQL), Zod for validation,
self-hosted Fira Sans, and Resend for email (optional until you are ready to send).

## What is included

- Home, About, What we do, Contact, and Get involved pages
- Contact, interest, and newsletter forms with server-side validation
- Double opt-in for the email list (confirmation link valid for 48 hours)
- Thank-you, not-found, and error pages
- Privacy policy, terms of use, cookie notice, and registration details pages
- Cookie choice banner, with one essential cookie
- Sitemap and robots file

Not included yet: the team area (sign-in and submission management), which was not part of the approved UI
review, and donations, which come later.

## Before you publish

1. Verify the foundation's official registration information before publishing it.
2. Have the foundation's legal adviser review the legal pages before launch.
3. Add real social media links to `src/lib/site.ts` (they are shown as labels only for now).

## Local setup

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
cp .env.example .env.local      # then fill in the values
npm run dev                      # http://localhost:3000
```

To test on a phone connected to the same Wi-Fi network, find your laptop's IPv4 address with `ipconfig` and open
`http://<IPv4-address>:3000` on the phone (for example, `http://192.168.1.25:3000`). The dev server listens on
the network interface; if the phone cannot connect, allow Node.js through Windows Defender Firewall on private
networks.

For a production check: `npm run build` then `npm start`.

## Supabase (database)

1. Create a project at supabase.com.
2. Open the SQL editor and run `supabase/schema.sql`. It creates three tables and turns on Row Level Security.
3. Copy the project URL and the **service role** key from Project Settings, API into `.env.local`.

The service role key bypasses Row Level Security, so it must only ever be used on the server.
It is never prefixed with `NEXT_PUBLIC_`, and it must never be placed in browser code or committed to git.

## Email

Newsletter confirmation requires a Resend API key and a verified sender address. Set `RESEND_API_KEY` and
`MAIL_FROM` in the server environment, and set `NEXT_PUBLIC_SITE_URL` to the public site URL so confirmation
links work. If email delivery fails, the signup form reports the failure and lets the visitor retry.
`TEAM_NOTIFY_EMAIL` is optional and receives team notifications when configured.

Team notifications deliberately contain no personal details. They say that a submission arrived.

## Deploying (Vercel)

1. Push this project to a private git repository.
2. Import it into Vercel. Vercel detects Next.js automatically.
3. Add every variable from `.env.example` in Vercel's project settings. Set `NEXT_PUBLIC_SITE_URL` to your real domain.
4. Attach your domain and confirm HTTPS is active.
5. Re-check the Supabase and Resend settings with the production values.

## Security measures in this build

- Security headers on every page: Content Security Policy, HSTS, frame blocking, no MIME sniffing, a strict
  referrer policy, a permissions policy, and cross-origin isolation (see `next.config.ts`).
- Every form is validated on the server with Zod, not only in the browser.
- Spam protection: a hidden honeypot field and a minimum time before a form can be sent.
- Rate limits on the contact, interest, and sign-up forms, based on a keyed hash of the requester's address.
- Database tables with Row Level Security on, and no public access. Only the server can read or write them.
- Email confirmation tokens are random, single-use, expire after 48 hours, and are stored only as keyed hashes.
- Error messages never reveal internal details, and logs record the type of failure, never the content submitted.
- In production, the forms refuse to run until `IP_HASH_SECRET` is set, so a missing secret cannot silently weaken rate limiting or token hashing.
- Self-hosted fonts, so visitors' browsers do not contact font servers.
- The cookie banner stores one essential cookie, and the site sets no analytics or marketing cookies yet.

## Known limits, and what to do next

- **Rate limiting** is held in server memory, so it resets when the server restarts and is not shared between
  server instances. For busy traffic, move it to a shared store such as Upstash Redis.
- **Bot protection** uses a honeypot and timing. Adding Cloudflare Turnstile is the next step if spam appears.
- **Email confirmation** needs a verified sending domain and valid Resend credentials before subscribers can confirm.
- **Newsletters** will need an unsubscribe link in every message you send. Add it before the first mailing.
- **Analytics**: if you add analytics, update the cookie notice and the banner first.
- **External security review**: the build plan includes a penetration test before launch. Schedule it before go-live.
- **Dependencies**: run `npm audit` regularly, and keep Next.js on a patched release. Enable automated dependency
  alerts in your repository host.

## Team area

A private area for named team members, at `/team`. It is not linked from the public site and is excluded from search engines.

### One-time setup

1. In the Supabase SQL editor, run `supabase/team-area.sql` after `supabase/schema.sql`.
2. In Supabase, go to Authentication, then Sign In / Providers, and **turn off "Allow new users to sign up"**. Only accounts you create can sign in.
3. In Supabase, go to Authentication, then Multi-Factor, and **enable TOTP** (authenticator app codes).
4. In Authentication, then Settings, set the JWT expiry to **1800 seconds** (30 minutes) to match the idle sign-out.
5. Add `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to your environment variables. All three are server-only.

### Adding a team member

1. In Supabase, go to Authentication, then Users, then **Add user**, and set an email and password.
2. Copy the new user's ID, then run in the SQL editor:
   `insert into public.team_members (user_id, name) values ('PASTE-USER-ID', 'Full Name');`
3. The member signs in at `/team/sign-in` and sets up their authenticator app on first sign-in.

To remove someone, set `active` to false in `team_members`.

### Losing a phone

In Supabase, open the user under Authentication, then Users, and remove their authenticator factor. They set it up again at their next sign-in.

### What the team area records

Every opened submission, status change, note, and subscriber export is written to `audit_log` with the team member's name and the time. If the record cannot be written, the action fails.

### Not included yet

- Backup codes for two-factor sign-in (recovery is through the steps above)
- Managing team members from inside the site (currently done in Supabase)
- Editing site content such as events and outreach updates (planned as the next build)

## Events and news

Team members manage events, outreaches, and news posts from **Events & news** in the team area. The public site shows them at `/events` and `/news`.

### One-time setup

1. In the Supabase SQL editor, run `supabase/content-area.sql` after the earlier SQL files. It creates the posts table and a public image bucket called `site-media`.
2. Set `SUPABASE_URL` before you build the site. The image security policy uses it.

### Publishing workflow

- **Save draft** keeps an item private. Only the team can see it.
- **Publish** makes it live immediately on the public site.
- **Unpublish** hides a live item again. Its URL stops working until it is published again.
- Event dates and times are entered in Ghana time, which matches UTC.
- Event pages show the item in **Coming up** until the start time passes, then move it to **Past events**.

### Safety

- Post text is shown as plain text only. Pasted HTML is never rendered.
- Images are checked by their contents, so a renamed file of another type is rejected. SVG files are never accepted.
- Every create, edit, publish, and unpublish is recorded in `audit_log`.
