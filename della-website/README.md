# Della Foundation website

The public website for Della Foundation, built from the approved UI design.

Stack: Next.js 16 (App Router), React 19, TypeScript, Supabase (PostgreSQL), Zod for validation,
self-hosted Fira Sans, and Resend for email (optional until you are ready to send).

## What is included

- Home, About, What we do, Contact, and Get involved pages
- Contact, interest, and newsletter forms with server-side validation
- Double opt-in for the email list (confirmation link valid for 48 hours)
- Thank-you, not-found, and error pages
- Privacy policy, terms of use, cookie notice, and registration details pages (draft text)
- Cookie choice banner, with one essential cookie
- Sitemap and robots file

Not included yet: the team area (sign-in and submission management), which was not part of the approved UI
review, and donations, which come later.

## Before you publish

1. Replace the sample text. Every line marked "Sample text:" lives in `src/app` and `src/lib/site.ts`.
2. Replace the [bracketed] placeholders: contact details, registration details, retention periods, governing law,
   and the last-updated dates.
3. Have the foundation's legal adviser review all four legal pages. The draft text is a starting point, not legal advice.
4. Add real social media links to `src/lib/site.ts` (they are shown as labels only for now).

## Local setup

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
cp .env.example .env.local      # then fill in the values
npm run dev                      # http://localhost:3000
```

For a production check: `npm run build` then `npm start`.

## Supabase (database)

1. Create a project at supabase.com.
2. Open the SQL editor and run `supabase/schema.sql`. It creates three tables and turns on Row Level Security.
3. Copy the project URL and the **service role** key from Project Settings, API into `.env.local`.

The service role key bypasses Row Level Security, so it must only ever be used on the server.
It is never prefixed with `NEXT_PUBLIC_`, and it must never be placed in browser code or committed to git.

## Email (optional at first)

Without `RESEND_API_KEY`, the site still works. Submissions are saved, but confirmation emails are not sent, and
the console shows a note in development. To turn email on, create a Resend account, verify your sending domain,
and set `RESEND_API_KEY`, `MAIL_FROM`, and `TEAM_NOTIFY_EMAIL`.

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
- **Email confirmation** needs a sending domain before subscribers can confirm. Without email configured,
  nobody can complete a subscription.
- **Newsletters** will need an unsubscribe link in every message you send. Add it before the first mailing.
- **Analytics**: if you add analytics, update the cookie notice and the banner first.
- **External security review**: the build plan includes a penetration test before launch. Schedule it before go-live.
- **Dependencies**: run `npm audit` regularly, and keep Next.js on a patched release. Enable automated dependency
  alerts in your repository host.
