# LifeContinuity AI — Frontend Prototype

A production-quality frontend for **LifeContinuity AI**, an emergency continuity platform for families navigating medical crises. Built with React 18, TypeScript, Tailwind CSS, React Router, Framer Motion, and Recharts.

## What's included

- Landing page (hero, features, how-it-works, testimonials, security, footer)
- Auth flow (Google OAuth mock, email/password, MFA/OTP)
- Dashboard (Urgency Score, Readiness Score, Emergency Status, Obligations, AI Recommendations)
- AI Life Organizer (source connectors, extraction pipeline)
- Document Vault (upload, search, categorize, AI summaries)
- Healthcare Continuity (medications, recovery timeline, caregiver notes)
- Financial Continuity (bills, EMIs, risk detection, budgeting checklist)
- Emergency Mode (one-click activation, live emergency dashboard)
- AI Continuity Playbook (6-category generated checklist, export options)
- Nominee Portal (manage nominees, OTP/PIN access preview)
- AI Chat Assistant (mock streaming conversation)
- Personal Life Graph (interactive SVG relationship graph)
- Analytics Dashboard (4 chart types via Recharts)
- Notification Center (channel + category filtering)
- Admin Dashboard (system stats, audit logs, security monitoring)

All data is realistic mock data (`src/lib/mockData.ts`) — there is no backend. See `docs/ARCHITECTURE.md` for the full production backend spec, and `docs/schema.prisma` for the database schema.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Visit `/` for the landing page, `/login` or `/signup` for auth, and any `/app/*` route for the dashboard (auth is mocked — any input proceeds).

## Build

```bash
npm run build
npm run preview
```

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Framer Motion · Recharts · Lucide Icons
