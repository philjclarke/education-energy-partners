# Education Energy Partners website

Marketing site for Education Energy Partners (EEP). It is currently a prototype shown to a small number of prospective partners, hosted at https://education-energy-partners.vercel.app and hidden from search engines.

- **Framework:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, plain CSS modules.
- **Content:** Prismic repository `0c7c6562`.
- **Hosting:** Vercel, deployed from `main`.

Next.js 16 differs from earlier versions. Read the guides in `node_modules/next/dist/docs/` before changing framework code (see `AGENTS.md`).

## Running locally

```bash
npm install
npm run dev -- -p 3200
```

Pages come from published Prismic content. To see unpublished content, open a preview link from Prismic (the "Development" preview points at localhost).

Environment variables (`.env.local` locally, Project Settings in Vercel):

| Variable | Purpose |
|---|---|
| `FORM_RECIPIENT_EMAIL` | Mailbox that receives every form and assessment email |
| `FORM_FROM_EMAIL` | Sender address on a domain verified in Resend |
| `RESEND_API_KEY` | Resend API key |

Without the Resend variables, forms show a "not connected" message instead of pretending to send. In local development the assessment still continues to the report so it can be worked on.

## Where things live

| Path | What it is |
|---|---|
| `app/(education)/` | Education pages, insights, assessment |
| `app/partners/` | Partner section with its own header |
| `app/actions/` | Server actions: site forms and the assessment |
| `components/sections/` | Presentational page sections (no Prismic knowledge) |
| `slices/` | Prismic slices: thin adapters from Prismic fields to sections |
| `customtypes/` | Prismic page type models |
| `lib/pages.ts` | Cached Prismic queries and SEO metadata |
| `lib/assessment/` | Assessment types, lookup, saved answers and report logic |
| `lib/email.ts` | Email sending, rate limit and bot checks |
| `app/globals.css` | Design tokens: every colour, type size and spacing value |
| `components/brand/Logo.tsx` | The only copy of the logo |

## Editing content in Prismic

Editors can change any page, add pages and publish articles without a developer.

- **Add an article:** create an *Article* document, fill in the title, excerpt, category, dates, body and sources, then publish. It appears on `/insights`, in its category and in related articles automatically. Tick *Featured* to list it first.
- **Policy articles:** update *Last reviewed* and each source's *Checked* date whenever the article is re-verified. Articles in the *Policy and procurement* category show a "Policy checked" label using that date.
- **Add a page:** create a *Page* document, give it a UID (its web address), optionally choose a parent page (for example `funding`), and build it from slices.
- **Links to this site** must be entered as full addresses (for example `https://education-energy-partners.vercel.app/contact`); the site turns them into fast internal links.
- **Photos:** upload to the media library and choose them in a hero slice. Always fill in alt text. Current hero photos are stock placeholders tagged `placeholder`.
- **Publishing** updates the live site within a few seconds through a webhook to `/api/revalidate`.

The header menu, footer links and the assessment are in code, not Prismic.

Model changes go through the Prismic CLI (`npx prismic ...`), never by editing the JSON by hand, and are sent to Prismic with `npx prismic push`.

## Energy Opportunity Assessment

`/energy-assessment` is a step-by-step form ending in a report at `/energy-assessment/report`.

- Answers live in the browser tab's `sessionStorage` only (`lib/assessment/store.ts`). Nothing personal is put in a web address or stored on the server.
- On submission the answers are emailed to the EEP mailbox with a random reference such as `EEP-7KQ2M9XA`. "Request a Call" sends a second short email.
- The report (`lib/assessment/report.ts`) is qualitative by design: no savings figures and no eligibility decisions.
- "Download PDF" uses the browser's print-to-PDF with a print stylesheet.

### Sample data and the Spirit API

The school and trust lookup currently returns **invented sample records** from `lib/assessment/directory.ts`. To connect real data, replace the body of `searchDirectory()` with a call to EdCo's Spirit API, keep the `DirectoryResponse` shape, and set `sample: false` in the source. The "Sample data" labels in the form, the report and the notification email then disappear. If the lookup fails, the form falls back to manual entry.

## Content rules

These come from the build specification and apply to code and content alike:

- No invented savings figures, customer logos, case studies, partners or accreditations.
- Every illustrative chart or scenario is labelled "Illustrative".
- Nothing may imply DfE endorsement.
- The legal entity and postal address stay off the site until the owner approves them.

## Before a public launch

- Remove the search-engine block in `app/robots.ts` and `app/layout.tsx`, and set `SITE_URL` (`lib/prismic-helpers.ts`) and `metadataBase` to the final domain.
- Replace placeholder photos and the draft privacy and terms pages.
- Connect the alerts form to a mailing-list service with unsubscribe.
- Add analytics with cookie consent, and a full Content-Security-Policy (`next.config.ts`).
