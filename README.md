# Toy store frontend (converted from Saaskin Scientific)
## Run
```
npm install
cp .env.local.example .env.local   # mock mode is default
npm run dev      # http://localhost:3000
npm run build && npm start
```

## CrocWeb deployment
This is a **Next.js Node.js app**, not a static HTML export. CrocWeb lists Node.js support on its [Cloud Web Hosting plans](https://www.crocweb.com/cloud-web-hosting/). Attach `3itoys.bwsoft.in` to a Node.js application in the hosting control panel and enable its free SSL certificate.

1. Select Node.js **20.9.0 or newer** (Node 22 LTS is recommended).
2. Deploy this repository to the app's private application root (not directly into the subdomain's public document root).
3. Before building, configure these public environment variables in the hosting panel, or copy `.env.production.example` to `.env.production`:
   ```
   NEXT_PUBLIC_API_MODE=mock
   NEXT_PUBLIC_SITE_NAME=Little Oak Toys
   NEXT_PUBLIC_SITE_URL=https://3itoys.bwsoft.in
   ```
   `NEXT_PUBLIC_*` values are included in browser assets at build time, so set them before building.
4. From the application root, run `npm ci` and `npm run build`.
5. Set the app's startup command to `npm start` and restart it from the hosting panel. The Next.js server uses the port provided by the host.
6. Open `https://3itoys.bwsoft.in` and verify the home page, product details, and a direct refresh on a nested route.

The production default canonical site URL is `https://3itoys.bwsoft.in`; local development still defaults to `http://localhost:3000`. Never upload `.env.local` or commit real credentials.

**Important:** With `NEXT_PUBLIC_API_MODE=mock`, this deploys a frontend demo only. Cart and account data stay in the visitor's browser; checkout does not take payment or send orders; contact/enquiry/newsletter submissions are not delivered. Product, price, shipping, policy, and company copy still contains demo or placeholder content. Mock mode intentionally sends `noindex`; do not enable search indexing or present this as a live store until approved content and a real backend/payment flow are in place.

## Mock vs API mode
`NEXT_PUBLIC_API_MODE=mock` (default): everything served from `lib/mockData.js` – no backend needed, site is `noindex`.
`api`: `lib/api.js` calls the backend described in `docs/API_CONTRACTS.md`. Only `lib/api.js` needs changing for real endpoints.
## Where to edit
- Company details, shipping, coupons, announcement: `lib/config.js` (brand/logo: `public/logo.svg` is a TEMP placeholder)
- Products, categories, ages, series, banners, FAQs, reviews: `lib/mockData.js` (add `src` URLs to `art` items / `images` for real photos; SVG placeholders are used otherwise)
- Design tokens: top of `app/globals.css`
## Structure (TypeScript / Tailwind 4)
`app/` routes, `app/components/` UI, `client-api/` API modules (`@/client-api`), `types/` interfaces, `lib/` utils + mock data, `public/` assets (copy your existing `public/` folder here).

## Old notes
`app/` routes: `/`, `/catalog`, `/catalog/[slug]` (product), `/category|age|series/[slug]`, `/cart`, `/checkout`, `/order-confirmation`, `/wishlist`, auth pages, `/account`, `/wholesale`, `/contact`, `/about`, `/our-story`, `/our-mission`, `/privacy`, `/returns`.
`components/` Header, Footer, SearchBox, ProductCard, Carousel, HeroBanner, Gallery, ProductView/Actions/Tabs, Reviews, Filters, Listing, AuthForm, OrderSummary, Providers (cart/wishlist/recent/demo-auth context).
