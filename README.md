# MUSE SOCIAL

Luxury interactive mirror photo booth website for Toronto events.

## Local development

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

- Booking enquiries persist in local PGlite when `DATABASE_URL` is unset.
- Admin preview password: `muse-admin-demo` (override with `ADMIN_PASSWORD` in production).

## Content updates

Edit `src/lib/content.ts` for packages, FAQs, occasions, gallery labels, and contact placeholders.

Replace images in `public/images/` using the same filenames.

## Secrets (published app)

- `ADMIN_PASSWORD` — admin panel access
- `STRIPE_SECRET_KEY` — optional deposit checkout
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics

Postgres is declared via `cursor-app.json` / `migrations/`.