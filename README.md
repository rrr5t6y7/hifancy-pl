# 24vape (24vapeonline.com)

Live (Cloudflare Workers, account `altashades@gmail.com`): **https://24vapeonline.com** (custom domain; `www.24vapeonline.com` also bound to the Worker)

Retail store for the Polish market selling 4 products with **cash on delivery (COD) only** and a flat **25 PLN delivery fee** (Poland only):

| Product | Price |
| --- | --- |
| Merry Mi Blade 30000 | 80,00 zł |
| HIFANCY DREAM 45000 | 85,00 zł |
| HIFANCY SPACE 50000 | 90,00 zł |
| HIFANCY SUPER 70000 | 109,00 zł |

- Site brand: **24vape** (future-proof for other brands)
- Languages: Polish (default, `/`) and English (`/en`)
- Stack: Next.js 16 + Tailwind CSS 4 + OpenNext Cloudflare + Wrangler + Cloudflare D1
- Shipping: Poland only, 25 PLN flat fee added at checkout
- Payment: cash on delivery (COD) only
- Company: Shenzhen Qingfang Technology Co., Ltd. (same as vapesooo), email vapesooo.partner@gmail.com
- WhatsApp: +86 137 2871 6463
- Orders: stored in D1, managed at `/admin` (Chinese admin UI)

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

Current production resources (already created):

- Worker: `hifancy-pl` (account `altashades@gmail.com`, `account_id` in `wrangler.jsonc`)
- D1: `hifancy-pl-db` (`e041d6a6-d8a8-4753-90b1-5a68d553801b`, region EEUR), schema already applied
- Secrets: `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` are set on the Worker

1. (Only if recreating) Create D1 database and replace `database_id` in `wrangler.jsonc`:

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

4. Custom domain `24vapeonline.com` (+ `www.24vapeonline.com`) is configured in
   `wrangler.jsonc` via `routes` with `custom_domain: true`. The domain is active on
   Cloudflare (`rihana.ns.cloudflare.com`, `zahir.ns.cloudflare.com`) and `SITE_URL`
   is `https://24vapeonline.com`. Redeploying updates the custom-domain routes.

## Enabling the "Buy Now" button on vapesooo

In `vapesooo/vapesooo-next-web`, the three HIFANCY product pages render a Buy Now
button next to the inquiry button only when this build-time env var is set:

```bash
NEXT_PUBLIC_24VAPE_URL=https://24vapeonline.com
```

Leave it unset to keep the button hidden. It links to `/products/<slug>` for Polish
and `/en/products/<slug>` for other locales.

## SEO / Google Search Console

- Google Search Console Domain property `24vapeonline.com` is verified via Cloudflare
  DNS TXT record (keep this record to stay verified):
  `google-site-verification=WHA7UFSG6d9LbkFYokpvZHMSxGAw0TW1L5m5WSraHJ8`
- Sitemap submitted: `https://24vapeonline.com/sitemap.xml` (18 discovered URLs)
- Cloudflare "Always Use HTTPS" is enabled; HTTP requests redirect to HTTPS.

## Order emails (Resend)

- Resend account (GitHub login), domain `24vapeonline.com` verified via Cloudflare DNS
  (DKIM TXT `resend._domainkey`, SPF CNAME `rsend` / `send`, DMARC TXT `_dmarc`).
- Worker secrets: `RESEND_API_KEY`; variable `EMAIL_FROM=vapeonline <support@24vapeonline.com>` (display name starts with a letter so Gmail shows a "V" letter avatar).
- Every successful order POST sends a Polish/English order confirmation email to the
  customer's email address, with a BCC copy to `altashades@gmail.com`
  (Reply-To: vapesooo.partner@gmail.com). Email failures are logged and never block
  order creation.

## Notes

- Product catalog lives in `data/products.ts`.
- Shipping fee constant: `SHIPPING_FEE_MINOR` in `lib/site.ts` (currently 2500 = 25,00 zł).
- Legal pages include the company details copied from vapesooo.
- Admin cookie is HMAC-signed (7 days) using `ADMIN_SESSION_SECRET` (falls back to
  `ADMIN_PASSWORD`).
