# Sixline Ltd — Stationery & Printing Store

A Next.js e-commerce application for a stationery, office-supplies, school-supplies, and printing-services business. The project is intended as a practical storefront prototype that can be adapted for a real business.

## Current technology

- Next.js 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- PostgreSQL
- Drizzle ORM
- Zustand for cart state
- Framer Motion for interface animations
- Sonner for toast notifications

## Current application areas

The codebase includes:

- Home page with hero, categories, featured products, services, testimonials, new arrivals, and best sellers
- Product catalogue with category, search, filter, and sorting support
- Product detail pages with product information and reviews
- Shopping cart state and cart drawer
- Checkout form interface
- About, services, and other informational routes
- PostgreSQL schema for categories, products, reviews, and orders
- Demo catalogue seed data
- A database health-check endpoint at `/api/health`

The checkout page is currently a checkout interface. Do not assume that a live payment provider, order fulfilment workflow, customer authentication, or production order processing is configured.

## Getting started

### Requirements

- Node.js compatible with the installed Next.js version
- npm
- A PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/nshutiyvan99-dotcom/website-demo.git
cd website-demo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the database

Create a local environment file named `.env.local` in the project root and add your PostgreSQL connection string:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
```

Use your own database credentials. Do not commit `.env.local`, passwords, API keys, or other secrets.

The application reads `DATABASE_URL` in `src/db/index.ts`. The current Drizzle configuration in `drizzle.config.json` contains a local placeholder connection string; update that configuration to match your development database before running Drizzle Kit commands.

### 4. Prepare the database

The schema is defined in `src/db/schema.ts`. Review the schema and your database connection before applying it. Drizzle Kit is included as a development dependency.

For a disposable local development database, you can use:

```bash
npx drizzle-kit push
```

Do not run schema or seed operations against a production database until you have a verified backup and have reviewed the changes.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the Next.js application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## Important safety and deployment notes

- The demo seed endpoint at `POST /api/seed` calls the seed routine in `src/db/seed.ts`. That routine deletes existing reviews, products, and categories before inserting demo records. Use it only with a disposable development database. It must be protected or removed before any public production deployment.
- The current `.github/workflows/static.yml` workflow uploads the repository root to GitHub Pages; it does not build the Next.js application. This app uses server-side database access and dynamic routes, so GitHub Pages is not an appropriate deployment target in its current form.
- A production deployment needs a Next.js-compatible hosting provider, a configured PostgreSQL database, environment variables, and a reviewed deployment workflow.
- The catalogue and reviews include sample/demo content. Replace these with accurate business data before presenting the site as a live store.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Contributions should be focused, tested, and documented.

## Project status

This is an actively developing prototype. Some interfaces and database structures exist, but production readiness, security hardening, payment processing, and deployment still require work.

## License

See [LICENSE](LICENSE).
