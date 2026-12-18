# agents.guestsquad.com

Single-page Next.js 14 site, deployed on Vercel at https://agents.guestsquad.com.

Started as a copy of the guestsquad.com homepage; all other pages, the AI crawler routing and the third-party analytics were removed.

## Develop

```bash
npm install
npm run dev
```

## Environment variables

The "Get a Coverage Quote" form posts to `/api/coverage-review`, which sends email through Gmail:

- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
