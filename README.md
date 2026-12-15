# History Calculator

A Next.js practice project. The current home page shows a users directory: it fetches sample users from JSONPlaceholder in the browser and displays their IDs, names, emails, and phone numbers. The directory uses sample data, not a local database, and needs network access to populate.

## Run locally

Use Node.js 20.9 or newer, as required by the locked Next.js version.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page is defined in `app/page.tsx`, and the directory is implemented in `components/users/UserListing.tsx`.

## Other commands

- `npm run lint` checks the source with ESLint.
- `npm run build` creates an optimized build.
- `npm start` serves that build locally.
