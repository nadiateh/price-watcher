# Price Watcher

![CI](https://github.com/YOUR-USERNAME/price-watcher/actions/workflows/ci.yml/badge.svg)

A small bot built with Playwright and TypeScript. It opens product pages in a real browser, reads the price, keeps a price history and raises an alert when a price is at or below your target.

## Use

```powershell
npm install
npx playwright install chromium
npm run watch
```

Edit `watchlist.json` to choose products and target prices. Results go to `data/history.json` and `data/alerts.log`.

## Tests

```powershell
npm test
```

The tests run the real scraper against a local fixture page, so they need no internet connection.

## Responsible use

Only point it at sites that allow automated access (check `robots.txt` and the terms of use). The default watchlist uses Books to Scrape, a practice site made for scraping.

## Ideas for next steps

- Send alerts by email or a chat message
- Run on a schedule with GitHub Actions
- Draw a price-history chart