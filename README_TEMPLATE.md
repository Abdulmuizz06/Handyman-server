Repair & Handyman Finder — Frontend Template

Overview

This repository is a frontend-only React template for a Repair & Handyman Finder platform. It uses React (JavaScript), React Router, and Tailwind CSS. All data is mocked with local JSON files in `src/data`.

Tech

- React (JavaScript)
- React Router
- Tailwind CSS
- No backend — mock data in `src/data`

Quick Start (PowerShell)

```powershell
# install deps
npm install

# run dev server
npm run dev
```

Project Structure (key folders)

- `src/components` — Reusable UI components (Navbar, Footer, Card, Button, Input, Select, RatingStars, FilterBar, ArtisanCard, etc.)
- `src/pages` — Route pages (Landing, Services, Booking, auth pages, profile pages, dashboards)
- `src/layouts` — `MainLayout` (public pages) and `DashboardLayout` (sidebar + topbar)
- `src/data` — Mock data: `artisans.js`, `bookings.js`
- `src/hooks` — custom hooks (if needed)

Implemented Routes

Public routes:

- `/` — Landing Page
- `/auth/login` — Login
- `/auth/register` — Register (Customer / Artisan tabs)
- `/services` — Browse & Filter Technicians
- `/artisan/:id` — Public Artisan Profile
- `/booking/:artisanId` — Booking form

Customer dashboard routes:

- `/dashboard/customer` — Overview
- `/dashboard/customer/profile` — Edit profile
- `/dashboard/customer/bookings` — Bookings
- `/dashboard/customer/messages` — Messages (dummy)
- `/dashboard/customer/settings` — Settings

Artisan dashboard routes:

- `/dashboard/artisan` — Overview
- `/dashboard/artisan/profile` — Edit profile
- `/dashboard/artisan/bookings` — Jobs/Bookings
- `/dashboard/artisan/messages` — Messages (dummy)
- `/dashboard/artisan/settings` — Settings

Notes

- All forms use local state and `console.log()` on submit. // TODO: connect to API when backend is available.
- Dummy data available in `src/data/artisans.js` and `src/data/bookings.js`.

If you'd like, I can:

- Start the dev server here and report any build errors.
- Add a short README to the project root (`README.md`) instead of `README_TEMPLATE.md`.
- Create a minimal test or demo script.
