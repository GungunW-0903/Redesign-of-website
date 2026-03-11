# NIT Patna — Website Redesign

A modern, accessible, and responsive redesign of the public-facing website for **National Institute of Technology Patna (NIT Patna)**. Built with Next.js 16 and TypeScript, the project reimagines the institute's digital presence with a focus on clarity, professionalism, and institutional identity.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript 5 |
| Styling | CSS Modules |
| Fonts | Manrope (sans-serif) + Playfair Display (serif) via `next/font/google` |
| Runtime | React 19 |
| Linting | ESLint (eslint-config-next) |

---

## Project Structure

```
nitp-redesign/
├── app/
│   ├── layout.tsx                      # Root layout, fonts, global metadata
│   ├── globals.css                     # Design tokens, resets, utility classes
│   ├── page.tsx                        # Landing / Home page
│   ├── admissions-admin-portal/        # Admissions portal entry point
│   ├── alumni-portal/                  # Alumni relations gateway
│   ├── recruitment-portal/             # Recruitment & hiring portal
│   ├── training-placement-portal/      # Training & placement cell
│   ├── department/
│   │   └── cse/                        # CSE department page
│   └── faculty/                        # Faculty directory and profiles
├── components/
│   ├── MainNav.tsx                     # Site-wide navigation bar
│   ├── SiteFooter.tsx                  # Site-wide footer
│   ├── Reveal.tsx                      # Scroll-reveal animation wrapper
│   └── home/
│       └── HomeExperience.tsx          # Home page interactive section
├── lib/
│   └── faculty.ts                      # Faculty data layer
└── public/                             # Static assets (images, icons)
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — overview of NIT Patna, key highlights |
| `/admissions-admin-portal` | Admissions & admin entry point |
| `/alumni-portal` | Alumni community portal and institute news |
| `/recruitment-portal` | Faculty and staff recruitment listings |
| `/training-placement-portal` | Training and placement cell information |
| `/department/cse` | Computer Science & Engineering department page |
| `/faculty` | Full faculty directory with profiles |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm / yarn / pnpm / bun

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Design System

- **Color palette:** Deep navy backgrounds (`#07111c`), warm gold accents (`#c9a35b`), teal highlights (`#78c4ac`), and soft off-white text (`#edf1f8`).
- **Typography:** `Manrope` for body and UI text; `Playfair Display` for editorial headings.
- **Layout:** CSS custom properties (`--font-sora`, `--font-merriweather`, `--radius-lg`, `--shadow-soft`) defined in `globals.css`.
- **Motion:** Scroll-based reveal animations via the `<Reveal>` component with `prefers-reduced-motion` support.
- **Accessibility:** Skip-to-content links, ARIA labels, keyboard-navigable interactive elements, and `:focus-visible` outlines throughout.

---

## Deployment

The project can be deployed on [Vercel](https://vercel.com) with zero configuration — connect the repository and Vercel will detect the Next.js app automatically.

For other platforms, run `npm run build` and serve the `.next/` output or use `npm run start` for a Node.js server.

---

## Repository

[https://github.com/GungunW-0903/Redesign-of-website](https://github.com/GungunW-0903/Redesign-of-website)
