FixItNow — Repair & Handyman Finder (Frontend Template)

Quick overview

This is a frontend-only React template (JavaScript) for a Repair & Handyman Finder platform. It uses React Router and Tailwind CSS. All data is mocked in `src/data` (no backend).

Prerequisites

- Node.js 18+ (or compatible)
- npm (or yarn / bun) — examples below use `npm`

Install dependencies

Open PowerShell in the project root (`C:\Users\USER\Desktop\handy-helper-hub-33`) and run:

```powershell
npm install
```

Run the dev server (local development)

```powershell
npm run dev
```

This starts Vite dev server and opens the app at `http://localhost:5173` (or another port shown in the console).

Build for production

```powershell
npm run build
```

Preview the production build locally

```powershell
npm run preview
```

Useful scripts

- `npm run dev` — start dev server
- `npm run build` — build optimized production files
- `npm run preview` — preview the built app
- `npm run lint` — run ESLint (if configured)

Troubleshooting / Tailwind notes

- If Tailwind styles look missing or the UI appears unstyled, stop the dev server and restart it after changes to Tailwind config or `index.css`. Vite + Tailwind regenerate CSS on server start.
- Tailwind is configured to scan `index.html` and `src/**/*.{js,jsx,ts,tsx}` files — if you add new file types, update `tailwind.config.ts` `content` entries.

Where to look in the code

- `src/components` — reusable UI components (Navbar, Footer, Card, Button, Input, Select, FilterBar, ArtisanCard, RatingStars, ConversationsList, ChatWindow)
- `src/pages` — pages/routes (Landing, Services, Booking, auth pages, dashboard subpages)
- `src/layouts` — `MainLayout.jsx` (public pages) and `DashboardLayout.jsx` (sidebar + topbar)
- `src/data` — mock data: `artisans.js`, `bookings.js`

Routes (implemented)

Public

- `/` — Landing
- `/auth/login` — Login
- `/auth/register` — Register (Customer / Artisan)
- `/services` — Browse technicians
- `/artisan/:id` — Artisan profile
- `/booking/:artisanId` — Booking form

Customer dashboard

- `/dashboard/customer`
- `/dashboard/customer/profile`
- `/dashboard/customer/bookings`
- `/dashboard/customer/messages` — Messaging UI (conversations + chat)
- `/dashboard/customer/settings`

Artisan dashboard

- `/dashboard/artisan`
- `/dashboard/artisan/profile`
- `/dashboard/artisan/bookings`
- `/dashboard/artisan/messages` — Messaging UI (conversations + chat)
- `/dashboard/artisan/settings`

Notes for contributors

- This template is UI-only. Forms and actions log to the console and use local mock data. Add `// TODO: connect to API` where you want to plug a backend.
- To persist mock message history between reloads, consider adding `localStorage` in `src/pages/dashboard/*/Messages.jsx`.

Need help?

If you'd like, I can:

- Start the dev server here and verify the UI and styles, reporting any build errors.
- Add localStorage for messages so conversations persist across reloads.
- Add simple demo data or fake incoming replies for a more interactive demo.
