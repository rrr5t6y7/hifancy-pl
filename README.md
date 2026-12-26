# HIFANCY Polska (hifancy-pl)

Retail store for the Polish market selling 4 products with **cash on delivery (COD)**:

| Product | Price |
| --- | --- |
| Merry Mi Blade 30000 | 80,00 zł |
| HIFANCY DREAM 45000 | 85,00 zł |
| HIFANCY SPACE 50000 | 90,00 zł |
| HIFANCY SUPER 70000 | 109,00 zł |

- Languages: Polish (default, `/`) and English (`/en`)
- Stack: Next.js 16 + Tailwind CSS 4 + OpenNext Cloudflare + Wrangler + Cloudflare D1
- Style: adapted from `vapesooo/eonys-site`
- WhatsApp: +86 137 2871 6463 (same as vapesooo)
- Orders: COD only, stored in D1, managed at `/admin` (Chinese admin UI)

## Local development

Requires Node.js 22+.

```bash
npm install
npm run db:migrate:local     # create local D1 orders table
npm run dev                  # http://localhost:3000
```

Create `.dev.vars` for local admin login (already gitignored):

```
ADMIN_PASSWORD=admin123
ADMIN_SESSION_SECRET=local-dev-session-secret-change-me
```

Admin: http://localhost:3000/admin

## Cloudflare deployment

1. Create D1 database (once) and replace `database_id` in `wrangler.jsonc`:

```bash
npx wrangler d1 create hifancy-pl-db
npm run db:migrate:remote
```

2. Set production secrets:

```bash
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put ADMIN_SESSION_SECRET
```

3. Build and deploy:

```bash
npm run cf:build
npx wrangler deploy
```

4. After the first deploy, put the real URL into `vars.SITE_URL` in `wrangler.jsonc`
   (or bind a custom domain in `routes`) and redeploy.

## Enabling the "Buy Now" button on vapesooo

In `vapesooo/vapesooo-next-web`, the three HIFANCY product pages render a Buy Now
button next to the inquiry button only when this build-time env var is set:

```bash
NEXT_PUBLIC_HIFANCY_PL_URL=https://your-hifancy-pl-domain
```

Leave it unset to keep the button hidden. It links to `/products/<slug>` for Polish
and `/en/products/<slug>` for other locales.

## Notes

- Shipping is currently free (included in product price), shipping = 0 PLN in orders.
- Product catalog lives in `data/products.ts`.
- Legal pages (`terms`, `privacy`) contain placeholder seller details to be completed
  before going live.
- Admin cookie is HMAC-signed (7 days) using `ADMIN_SESSION_SECRET` (falls back to
  `ADMIN_PASSWORD`).
