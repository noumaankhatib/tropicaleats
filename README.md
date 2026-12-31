# Tropical Eats

The Tropical Eats website: a storefront for fresh Alphonso mangoes and mango
products from our farms in Ratnagiri and Raigad, Maharashtra.

The shop sells in Indian rupees (₹). Products are added and edited in one
content file, `src/content.ts`.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Home page: hero carousel, statement banner, shop shelves, our farm story, promises. |
| `/shop` | All products, with shelf chips, search and sort. |
| `/shop/:slug` | Product page: photo, sizes, price, details, add to bag. |
| `/our-story` | Our roots. Our journey. Timeline, stats, seasons and the important dates. (`/farm` redirects here.) |
| `/visit` | Farm visit: when visits are open and a booking request form. |
| `/partner` | Become a Partner page. |
| `/gifting` | Gifting page. |
| `/bag` | Bag and checkout form. |
| `/order/:reference` | Order confirmation. |

The top bar has the logo, Home, Shop, Become a Partner, Gifting, Farm visit,
the Bag button and the Menu button. Menu opens a side panel from the right.

## Tech stack

- **React 19** with **React Router 8** for the pages.
- **Vite 8** for the dev server and build.
- **Tailwind CSS 4** for styles.
- **Motion** for animations.
- **Lucide** for icons.
- **Hono** on **Cloudflare Workers** for the small API (`/api/stock`,
  `/api/promo`, `/api/order`, `/api/subscribe`).
- **TypeScript** for all code.

## Getting started

Install the packages:

```bash
bun install
```

Start the dev server:

```bash
bun run dev
```

Other scripts:

```bash
bun run build       # build for production
bun run preview     # preview the production build
bun run typecheck   # type check with tsc
```

## Project structure

```
src/
  content.ts        All text, prices, products, categories and farm content
  App.tsx           Routes
  main.tsx          App entry
  styles.css        Design tokens and base styles
  server/
    app.ts          Hono API (stock, promo, order, newsletter), shared by both deploys
  worker/
    index.ts        Cloudflare Worker: runs the API and serves the static site
api/
  [...route].ts     Vercel Function: runs the shared Hono API
vercel.json         Vercel build and SPA rewrite
  lib/
    pricing.ts      Promo codes, line totals and order totals
    stock.ts        Live stock from /api/stock
    store.tsx       Bag, currency, orders and toasts (saved in the browser)
    title.ts        Browser page title
  components/
    Chrome.tsx      Header, menu overlay, bag drawer, footer
    HeroCarousel.tsx  Home page hero carousel
    Cards.tsx       Product, jar and recipe cards
    Brand.tsx       Logo, curved text, hero hill
    ui.tsx          Shared UI parts (buttons, headings, chips, inputs)
  pages/
    Home.tsx, Shop.tsx, Product.tsx, Farm.tsx, Info.tsx, Bag.tsx, NotFound.tsx
public/
  images/           Product, farm and logo images (webp, plus the logo png)
  favicon.svg
scripts/
  postbuild.mjs     Copies worker output after the build
```

## Editing content

Most site text lives in `src/content.ts`:

- `brand`: name, tagline, email (`care@tropicaleats.in`), place, founded year.
- `nav`: top menu and menu overlay links.
- `categories`: shelf chips and the home page shelf cards.
- `products`: every shop product, with sizes, prices, photos and details.
- `home`: home page sections (statement, shelves, our farm story, promises).
- `farm`: farm page story, timeline, stats and seasons.
- `farm.timeline`, `farm.seasons`, `farm.seasonDates`: farm page content.
- `shop`, `productPage`, `bag`, `order`, `footer`, `notFound`, `partner`,
  `gifting`: page copy.

After a change, run `bun run typecheck` to check for errors.

## Products

Current products (all prices in ₹):

| Product | Shelf | Sizes |
| --- | --- | --- |
| Fresh Alphonso Mangoes | Fresh Alphonso Mangoes | 1 dozen ₹999, 2 dozen ₹1,890 |
| A1 Fresh Alphonso Mangoes (Premium) | Fresh Alphonso Mangoes | Premium box ₹1,999 |
| A2 Fresh Alphonso Mangoes (Classic) | Fresh Alphonso Mangoes | Classic box ₹1,299 |
| A3 Fresh Alphonso Mangoes (Value) | Fresh Alphonso Mangoes | Value box ₹999 |
| Alphonso Mango Pulp | Mango Pulp | 1 kg jar ₹499, two jars ₹949 |

The shelves Fruit Juices, Jams, Freeze-Dried Fruits, Coconut Products and Gift
Boxes are shown as "Coming soon". Their chips are disabled until products are
added to them.

## Prices, delivery and promos

- Currency: Indian rupees only.
- Standard delivery: ₹99. Express delivery: ₹199. Pickup at the farm: free.
- Free standard delivery on orders of ₹2,000 or more.
- Promo codes: `TROPICAL10` (10% off) and `WELCOME15` (15% off the first order).

Delivery prices, the free delivery limit and promo codes live in
`src/content.ts` (`bag`) and `src/lib/pricing.ts` (`PROMOS`).

## Images

All images are in `public/images` and are loaded with `img('name')`, which
points to `/images/<name>.webp`. To swap a photo, replace the file with the
same name, or add a new file and point the product or category to it in
`src/content.ts`.

## Stock

`/api/stock` returns seed stock for every product: 40 in stock by default.
Products with fewer than 6 show "Only N left"; 0 shows "Sold out". Stock is
set in `src/worker/index.ts`.

## Deploy

### Cloudflare Workers

The project builds as a Cloudflare Worker with static assets. Build first:

```bash
bun run build
```

Then deploy with Wrangler from the project folder. `wrangler.jsonc` and
`deploy.json` hold the worker name (`farm-produce`) and settings.

### Vercel

The project can also deploy on Vercel. Import the repo in Vercel and deploy.
No build settings are needed, because `vercel.json` holds them:

- Build command: `bun run build:vercel` (`vite build --mode vercel`). This
  builds a plain static site to `dist/` and skips the Cloudflare plugin.
- Output directory: `dist`.
- API: `api/[...route].ts` is a Vercel Function that runs the same Hono API
  from `src/server/app.ts` (stock, promo, order, subscribe). It uses the
  Node.js runtime through `getRequestListener` from `@hono/node-server`.
  Vercel detects the Node.js runtime by itself; do not add a `functions`
  runtime block in `vercel.json`, because wrong runtime names fail the build
  with `invalid_function_runtime`. The catch-all file name keeps the full
  `/api/...` path, so the API routes match as written.
- Rewrites: every path that is not a file or a function goes to
  `/index.html`, so page links work on refresh.

To test the Vercel build locally:

```bash
bun run build:vercel
```

Note: the Cloudflare Worker (`src/worker/index.ts`) and the Vercel
Function (`api/[...route].ts`) both use `src/server/app.ts`. Edit API routes there
once and both deploys get the change.

## Notes

- Checkout is a demo. No payment is taken. Wire `/api/order` in
  `src/worker/index.ts` to a payment provider to take real orders.
- `/api/subscribe` is a demo. Wire it to your email tool to send newsletters.
- The order form accepts an Indian PIN code (6 digits), or a postcode in
  other countries listed in `bag.countries`.
- Orders, bag items and promo codes are saved in the visitor's browser.
