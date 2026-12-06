# Prompt Wars

Event website for **Prompt Wars**, hosted by **GDG On Campus · NIT Andhra Pradesh** and sponsored by **CodeCrafters**.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**

## Getting Started

```bash
npm install
```

Create a `.env` file from `.env.example` (optional, overrides the default registration form URL):

```env
VITE_REGISTRATION_URL=https://forms.gle/mVJSCwGJM89KLDuFA
```

Start the development server:

```bash
npm run dev
```

## Scripts

```bash
npm run dev      # Start local dev server
npm run lint     # Run ESLint
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Configuration

All event details—date, time, venue, problem statements, prizes, sponsors, and registration links—are managed in `src/data/event.ts`. See `architecture.md` for the full project layout.

## Deployment

Deploy the `dist/` output from `npm run build` to **Vercel**.
