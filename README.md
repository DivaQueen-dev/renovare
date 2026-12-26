# Renovare

**Where campus fashion breathes again.**

Renovare is a campus-focused circular fashion marketplace prototype for students to exchange, rent, and sell clothing. It explores an alternative to fast fashion through peer-to-peer reuse and a virtual Swap Credits system.

## Preview

![Renovare landing page showing the campus fashion marketplace, exchange modes, sustainability section, and student testimonials](docs/images/renovare-home.webp)

## Features

| Mode | Experience |
| --- | --- |
| Swap | Browse clothing and exchange items using virtual Swap Credits. |
| Rent | Explore rental listings, daily prices, and rental duration options. |
| Sell | Discover second-hand clothing with price and discount comparisons. |

- Category filters and sorting for marketplace listings.
- Item details, listing forms, and photo previews.
- Swap Credits wallet with a locally stored credit balance.
- Sign-in and registration interface with sample campus accounts.
- Student profile and campus leaderboard screens.
- Responsive interface with animated page transitions.

## Tech stack

| Technology | Role |
| --- | --- |
| React 18 + TypeScript | Frontend components and application logic |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| Framer Motion | Animations and transitions |
| React Router | Client-side navigation |
| Radix UI + Lucide | Interface primitives and icons |
| React Context + localStorage | Prototype state and persistence |

## Getting started

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/DivaQueen-dev/renovare.git
cd renovare
npm ci
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Project structure

```text
renovare/
├── docs/images/      # Project screenshot
├── src/
│   ├── assets/       # Logo and visual assets
│   ├── components/   # Marketplace and reusable UI components
│   ├── context/      # Application state and credits
│   ├── data/         # Sample listings and demo data
│   ├── hooks/        # Reusable React hooks
│   ├── pages/        # Landing, marketplace, wallet, profile and campus
│   ├── App.tsx       # Application routes
│   └── main.tsx      # React entry point
├── package.json
└── vite.config.ts
```

## Sustainability objective

Renovare is designed around clothing reuse, affordability, and campus community participation, in alignment with UN Sustainable Development Goal 12 (Responsible Consumption and Production).

## Current scope

This is a frontend prototype. Listings, testimonials, campus rankings, and environmental impact statistics are illustrative demo data, not independently verified outcomes. Authentication and Swap Credits are simulated on the client; real email verification, secure accounts, persistent shared listings, payment processing, and transaction settlement require a backend. Do not use real credentials or process real transactions in the current version.

## Roadmap

- Secure student email verification and account management.
- Persistent inventory and transaction history.
- Reliable credit accounting and listing moderation.
- Validated environmental impact estimates.
- Backend integration and end-to-end testing.
