# TALIA TRANS Admin Dashboard

A production-ready React admin dashboard for **TALIA TRANS**, a ride-hailing platform operating in Goma, Bukavu, Butembo, and Uvira.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **React Query** for server state
- **Zustand** for client state
- **React Router** for routing
- **Recharts** for analytics
- **Mapbox GL** for maps (optional)
- **Headless UI** for accessible components

## Features

- **Authentication** – JWT login with role-based access (Admin / Operator)
- **Dashboard** – KPIs, trips/revenue/new users charts
- **Drivers** – List, profile, approve/suspend, documents
- **Riders** – List, profile, search/filter, suspend/reactivate
- **Trips** – List with filters, detail page with map and timeline
- **Tokens** – Balance management, credit/deduct, transaction history
- **Revenue** – Financial analytics, commission, payment records
- **Live Map** – Real-time driver and trip monitoring
- **Reports** – Daily/weekly/monthly/drivers/revenue, export PDF/Excel
- **Notifications** – Admin alerts dropdown

## Prerequisites

- Node.js 18+
- npm or yarn

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_BASE_URL` | Backend API base URL | Yes (production) |
| `VITE_MAPBOX_TOKEN` | Mapbox access token for maps | No (maps disabled if empty) |
| `VITE_APP_ENV` | `development` \| `staging` \| `production` | No (default: development) |

```bash
cp .env.example .env.local
# Edit .env.local with your values
```

## Development

```bash
npm install
npm run dev
```

App runs at [http://localhost:5173](http://localhost:5173).

**Demo credentials:**
- Admin: `admin@taliatrans.com` / `password123`
- Operator: `operator@taliatrans.com` / `password123`

## Production Build

```bash
npm run build
```

Output is in `dist/`.

```bash
npm run preview
```

Serves the production build locally.

## Deployment

1. Set environment variables for the target environment.
2. Build: `npm run build`
3. Serve `dist/` with any static host (Nginx, Vercel, Netlify, etc.).

For SPA routing, configure the server to serve `index.html` for all routes (fallback).

### Example Nginx

```nginx
location / {
  root /path/to/dist;
  try_files $uri $uri/ /index.html;
}
```

## Project Structure

```
src/
├── api/          # HTTP client, config, error handling
├── assets/
├── components/
├── hooks/
├── layouts/
├── pages/
├── services/
├── store/
├── types/
├── utils/
└── styles/
```

## Performance

- Route-level **code splitting** via React.lazy
- Lazy-loaded pages with Suspense
- React Query caching and `staleTime` tuning
- Vite optimizations (minification, tree-shaking)

## License

Private – TALIA TRANS
