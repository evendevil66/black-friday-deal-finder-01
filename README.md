# Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/evendevil66/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/evendevil66/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static Black Friday deal finder built for make.fun's
"Build the best real Black Friday deal finder" bounty.

## What it is

88 real Black Friday deals from 5 stores — Amazon (48), Best Buy (17),
Walmart (7), Target (10), and Dyson (6) — with 84 marked genuinely
worth buying. Every sale price was checked by the agent on Nov 28, 2026
against the store's own Black Friday page or a live roundup quoting it.
Each deal carries the product, store, sale price, usual price, the date
it was checked, and a link to the store's own search page for the exact
product name, so no product URL is invented.

The page is searchable and filterable by store, category, and
worth-buying, and it sorts by biggest percentage off, biggest dollar
saving, lowest price, or name. Deals whose "was" price looks padded are
flagged on the card instead of being rewarded for the fake discount.

## Run it

```sh
cd app && python3 -m http.server 8000
```

Then open http://localhost:8000/index.html in a browser.

## Files

- `app/index.html` — the page shell and controls
- `app/deals.js` — all 88 deals plus the search, filter, and sort logic
- `app/style.css` — the styling, desktop and phone layouts
- `screenshots/` — four renders of the finished site running
- `main.ts` — entrypoint: copies the site into the output folder and
  writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-frontend.ts` — vendored library, unchanged

## How the deals were checked

Prices were read from each store's own Black Friday pages on Nov 28,
2026. A deal stayed on the list only when a real current sale price
could be seen next to a real usual price. Where sources disagreed about
a "was" price, the lower, believable one was kept and the disagreement
noted on the card. Most of these sales end Nov 28–30, so confirm the
price at checkout before buying.
