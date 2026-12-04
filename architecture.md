# Prompt Wars — Architecture

## Overview

**Prompt Wars** is a responsive, client-only event website built with React, Vite, TypeScript, and Tailwind CSS v4. It presents the competition overview, prize tiers, sponsors, and registration flow without a custom backend or database.

## Tech Stack

- **React 19** — UI components and page sections
- **Vite** — development server and static production bundler
- **TypeScript** — type-safe event configuration and component props
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite` (`@import "tailwindcss";` in `src/index.css`)
- **Lucide React** — UI icons
- **Vercel** — static site hosting for the `dist/` output

## Page Structure

The site uses a single-page layout with anchor navigation in the sticky header:

1. **Hero** — event title, summary, optional confirmed date/time/venue metadata, and primary registration CTA
2. **About** — competition overview
3. **Format** — rounds, participation mode, and rules
4. **Prizes** — first, second, and third place awards
5. **Schedule** — event timeline
6. **Sponsors** — sponsor cards with approved names, logos, and external links
7. **FAQ** — collapsible participant questions and answers
8. **Register** — closing registration callout
9. **Footer** — event summary, organizer contact email, and social links

Sections and their corresponding navbar links are rendered conditionally from `src/data/event.ts`, so unconfirmed sections remain hidden until their data is populated.

## Project Structure

```text
prompt-wars/
├── public/
│   ├── images/
│   └── logos/
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── RegisterButton.tsx
│   │   └── SectionHeading.tsx
│   ├── data/
│   │   └── event.ts
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── FAQ.tsx
│   │   ├── Format.tsx
│   │   ├── Hero.tsx
│   │   ├── Prizes.tsx
│   │   ├── Register.tsx
│   │   ├── Schedule.tsx
│   │   └── Sponsors.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Content Configuration

All event-specific copy and metadata live in `src/data/event.ts` (`EventConfig`), keeping content updates decoupled from layout components:

- **Core details** — event name, description, and `VITE_REGISTRATION_URL`
- **Event metadata** (`meta`) — date, time, and venue
- **About** (`about`) — heading, lead copy, and overview paragraphs
- **Format** (`format`) — participation mode, rounds, and rules
- **Prizes** (`prizes`) — placement tiers and team-winner notes
- **Schedule** (`schedule`) — timeline entries
- **Sponsors** (`sponsors`) — sponsor name, website URL, tier, and optional logo asset path
- **FAQs** (`faqs`) — question-and-answer items
- **Contact** (`contact`) — organizer email and social links

## Registration Flow

Registration is handled by an external hosted form (such as Google Forms or Tally):

1. `src/data/event.ts` reads `import.meta.env.VITE_REGISTRATION_URL`.
2. `RegisterButton` opens the configured URL in a new tab (`target="_blank" rel="noopener noreferrer"`).
3. When `VITE_REGISTRATION_URL` is unset, `RegisterButton` renders a disabled pending state (`Registration Opening Soon`).

No participant data is stored in `localStorage` or processed on the client.

## Sponsor Integration

Sponsor details are configured in `src/data/event.ts` and rendered by `src/sections/Sponsors.tsx`:

- **CodeCrafters** (`https://codecrafters.io`)
  - **1st Place:** 2-year VIP CodeCrafters membership
  - **2nd Place:** 1-year VIP CodeCrafters membership
  - **3rd Place:** 6-month VIP CodeCrafters membership
  - Team winners receive a membership for each team member.

Sponsor-supplied logo files are placed in `public/logos/` and referenced via `logoUrl`. If a logo file is omitted or fails to load, the card falls back to the approved sponsor name.

## Data Flow & Boundaries

```text
src/data/event.ts (EventConfig)
        │
        ▼
  src/App.tsx & Page Sections
        │
        ├── Sponsor Cards ──► External Sponsor Websites
        │
        └── Register CTA  ──► Hosted Registration Form (VITE_REGISTRATION_URL)
```

- **Data layer:** `src/data/event.ts`
- **Presentation layer:** `src/components/` and `src/sections/`
- **External integrations:** Outbound links to sponsor websites and the hosted registration form

## UI & Accessibility

- Mobile-first responsive layout across phone, tablet, and desktop breakpoints
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and a skip-to-content link
- Keyboard-accessible controls with visible focus rings and native `<details>`/`<summary>` FAQ accordions
- Reduced-motion support via `@media (prefers-reduced-motion: reduce)` in `src/index.css`

## Local Development & Deployment

### Setup

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and set the public registration form URL:

```env
VITE_REGISTRATION_URL=https://your-registration-form-url
```

> Variables prefixed with `VITE_` are bundled into client-side code. Only public configuration belongs here.

### Scripts

```bash
npm run dev      # Start local Vite dev server
npm run lint     # Run ESLint
npm run build    # Type-check and build production assets to dist/
npm run preview  # Preview the production build locally
```

Deploy the generated `dist/` directory to Vercel and configure `VITE_REGISTRATION_URL` in your project's environment settings.
