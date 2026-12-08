# Concierge Next.js quickstart

A Next.js (App Router) page that lists open [Concierge](https://conciergetickets.net) tickets and the CSAT summary. All API calls run in a Server Component, so your API key never reaches the browser.

## Run

```sh
cp .env.example .env.local   # CONCIERGE_API_KEY (Dashboard -> Settings -> API Keys) and CONCIERGE_GUILD_ID
npm i
npm run dev                  # http://localhost:3000
```

## How it works

- [`lib/concierge.ts`](lib/concierge.ts): a 20-line `fetch` helper (marked `server-only`) for `GET /api/v1/ext/{guildId}/tickets?status=OPEN` (returns `{ tickets, total }`) and `GET /api/v1/ext/{guildId}/csat`.
- [`app/page.tsx`](app/page.tsx): an async Server Component that renders both.
- [`app/error.tsx`](app/error.tsx): shows API errors (bad key → 401, key for another server → 403, rate limited → 429).

Full endpoint list: [concierge-openapi](https://github.com/conciergetickets/concierge-openapi).

## Using the SDK instead

Once `@conciergetickets/sdk` is published, replace `lib/concierge.ts` with it to get typed models, retries and pagination.

## License

MIT
