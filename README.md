[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/evendevil66/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/evendevil66/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# The Deal Ledger — Real Black Friday Deals, Checked Nov 28

A static deal finder with **155 real Black Friday and Cyber Monday
deals from 10 stores** — Amazon, Best Buy, Dyson, Walmart, Target,
Newegg, Dell, Samsung, B&H Photo and Home Depot. Every price was
checked by hand on Nov 28, 2026, on the store's own product page, and
every card links straight to that product page. Nothing here is made
up: no invented products, prices or links.

## What makes it worth a look

- **Direct links, all of them.** All 155 deals link to the product's
  own page at its store — no search pages standing in for a link.
- **A real-deal signal.** Each card says whether the deal is genuinely
  worth buying, and flags the 7 deals whose store "was" price looks
  inflated, so the discount reads bigger than it really is.
- **Product photos.** 35 deals carry the product's own photo, saved
  locally in `app/images/`; the rest show a plain tile instead of a
  broken image. The page makes no network requests at all.
- **Search, filter and sort.** Filter by store or category, search by
  product, sort by biggest discount, biggest saving, or price. Top
  picks and a ranked biggest-savings list sit above the full list.

## How it is built

- `app/` — the site as plain static files: `index.html`,
  `style.css`, `deals.js` (the 155 checked deals) and `images/`.
  Open `app/index.html` in a browser; there is no build step.
- `main.ts` — a Node 22 program (standard library only) that checks
  the site is complete, copies it to the output folder and writes
  `dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the site running, one at phone
  size.
- `vendor/makefun-frontend.ts` — copied from the kit unchanged, as the
  rules require.

## Run it

```sh
# Look at the site: open app/index.html in a browser, or serve this
# folder with any static server, for example:
python3 -m http.server 8080

# Build the hand-in dossier
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Prices were checked on Nov 28, 2026 and move fast on Black Friday
weekend — a store may have changed a price since. The checked time is
shown on every card.
