# Toy store frontend (converted from Saaskin Scientific)
## Run
```
npm install
cp .env.local.example .env.local   # mock mode is default
npm run dev      # http://localhost:3000
npm run build && npm start
```
## Mock vs API mode
`NEXT_PUBLIC_API_MODE=mock` (default): everything served from `lib/mockData.js` – no backend needed, site is `noindex`.
`api`: `lib/api.js` calls the backend described in `docs/API_CONTRACTS.md`. Only `lib/api.js` needs changing for real endpoints.
## Where to edit
- Company details, shipping, coupons, announcement: `lib/config.js` (brand/logo: `public/logo.svg` is a TEMP placeholder)
- Products, categories, ages, series, banners, FAQs, reviews: `lib/mockData.js` (add `src` URLs to `art` items / `images` for real photos; SVG placeholders are used otherwise)
- Design tokens: top of `app/globals.css`
## Structure
`app/` routes: `/`, `/catalog`, `/catalog/[slug]` (product), `/category|age|series/[slug]`, `/cart`, `/checkout`, `/order-confirmation`, `/wishlist`, auth pages, `/account`, `/wholesale`, `/contact`, `/about`, `/our-story`, `/our-mission`, `/privacy`, `/returns`.
`components/` Header, Footer, SearchBox, ProductCard, Carousel, HeroBanner, Gallery, ProductView/Actions/Tabs, Reviews, Filters, Listing, AuthForm, OrderSummary, Providers (cart/wishlist/recent/demo-auth context).
