# Ibrahim Shelukindo — Developer Portfolio

Personal developer portfolio for **Ibrahim Shelukindo**, Full Stack Developer (Computer Science student, Business Analytics minor).

Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and an **Express** server (`server.ts`) hosting the `/api/contact` endpoint, `sitemap.xml`, and `robots.txt`.

> Note: This project runs on React + Vite + Express (configured for this workspace runtime) while providing clean client-side routes, per-page SEO tags, JSON-LD Person schema, dark/light/system theming, print-ready CV CSS, and a validated contact API.

## Pages

- `/` — Home (60-second pitch, fact strip, featured 3 projects, stack preview, experience snapshot, TAS note, CTA)
- `/about` — Story, Arusha/Pune background, education, working principles
- `/experience` — Vertical timeline, founder role, earlier experience row, education, CV download
- `/projects` — Filterable catalog (`All`, `Web Systems`, `E-commerce`, `Data`, `Client Websites`)
- `/projects/:slug` — 7 detailed case studies with `<ArchitectureDiagram />`, tech choices, challenges, qualitative outcomes, and sanitized views for confidential internal projects
- `/skills` — Grouped skills mapped directly to case studies (no bars or ratings)
- `/resume` — Print-friendly web CV (`Ctrl+P` / `Cmd+P`) and PDF download link
- `/contact` — Direct contact details (including phone/WhatsApp only on this page) and contact form
- `*` — Branded 404 page

## Content & Assets to Add

All editable configuration lives in `src/config/site.ts`, and structured content lives in `src/data/`:

1. **Profile photo**: Add `public/profile.jpg`. Until present, the UI displays a framed `IS` monogram placeholder.
2. **Downloadable CV**: Add `public/Ibrahim_Shelukindo_CV.pdf` so the "Download CV" buttons serve your actual PDF.
3. **Project screenshots**: Replace or update `image` fields in `src/data/projects.ts` with real screenshots placed in `public/projects/` when ready. Internal systems (`FLAME Counselling System`, `Signal MDM`) intentionally use sanitized conceptual visuals.
4. **Metrics & repo URLs**: Optional `metrics` arrays and `repoUrl` fields are ready in `src/data/projects.ts` (left empty until verified numbers or public repositories are supplied).
5. **Availability text & learning list**: Update `availabilityText` and `currentlyLearning` in `src/config/site.ts`.

## Environment Variables

Copy `.env.example` to `.env` and populate server-side variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `APP_URL` | Recommended | Canonical base URL for `sitemap.xml` and `robots.txt` |
| `VITE_SITE_URL` | Recommended | Public base URL for client canonical tags |
| `RESEND_API_KEY` | For email delivery | Resend API key used by `/api/contact` |
| `RESEND_FROM` | Optional | Verified sender address (defaults to Resend onboarding address) |
| `CONTACT_TO_EMAIL` | Optional | Recipient inbox (defaults to `ibrahimshelukindo32@gmail.com`) |
| `SUPABASE_URL` | Optional | Supabase project URL for persisting messages |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-side key for inserting into `public.messages` |

If using Supabase persistence, execute `supabase/schema.sql` in your Supabase SQL editor.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

## Security Safeguards

- Strict server-side `zod` validation on `/api/contact`
- Hidden honeypot field to silently filter automated spam
- In-memory IP rate limit (5 requests per hour)
- HTML escaping on outbound email bodies
- API keys strictly kept in server-side `process.env`
- Supabase RLS enabled on `public.messages`
