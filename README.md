# Rwanda Youth Idea Develop Hub

Premium African digital ecosystem — youth innovation platform, project hub, and BMB DEV AI workspace.

**Founder:** Bizimana Fils  
**AI System:** BMB DEV AI

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Framer Motion
- Supabase (PostgreSQL, Auth, Storage, Realtime)
- Recharts (analytics)

## Quick Start

```bash
cd rwanda-youth-hub
npm install
npm run dev
```

Open `http://localhost:5173`

## Environment

Copy `.env.example` to `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_OPENAI_API_KEY=optional
VITE_ADMIN_EMAIL=admin@rwandayouthhub.local
```

Without Supabase, the app runs in **local demo mode** (localStorage).

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Create storage buckets: `media-uploads`, `background-slides`, `message-attachments`
4. Enable Realtime on `messages` and `conversations`
5. Create an admin user in Auth and set `profiles.role = 'admin'`

## Admin Login

- **With Supabase:** Use your Supabase Auth admin account
- **Demo mode:** Email from `VITE_ADMIN_EMAIL`, password 8+ characters

## Features

- Cinematic Rwanda slideshow background (22+ slides, 15s interval)
- Imigongo geometric patterns (SVG)
- Glassmorphism UI (except AI workspace `#0f0f19`)
- Projects hub with link auto-detection
- Real-time messaging (Supabase Realtime)
- Visitor analytics dashboard
- Feedback search
- BMB DEV AI with 7 thinking modes

## Assets

Place your images in `public/assets/`:

- `logo.png` — BMB logo (included)
- `founder.png` — Founder portrait (optional)

## Build

```bash
npm run build
npm run preview
```
