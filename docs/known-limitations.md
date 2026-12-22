# Known limitations and production-readiness checklist

This document records issues observed in the current repository. It is not a statement that these issues have already been fixed.

## High priority

### 1. Protect the demo seed endpoint

`src/app/api/seed/route.ts` exposes a POST endpoint that invokes `seed()`. The seed routine in `src/db/seed.ts` deletes existing reviews, products, and categories before inserting sample data.

Before production:
- Remove the public route, or protect it with an administrator-only mechanism.
- Make seeding an explicit, local-only operation.
- Replace destructive reseeding with safe, repeatable seed logic.
- Test the behavior against a disposable database.

### 2. Replace the current GitHub Pages workflow

The current `.github/workflows/static.yml` uploads the repository root as a Pages artifact. It does not install dependencies or build the Next.js application.

The application uses dynamic server routes and PostgreSQL access, so a static GitHub Pages deployment cannot run the complete application. Choose a Next.js-compatible host and replace the workflow with a deployment process appropriate to that host.

### 3. Review database configuration

The app reads `DATABASE_URL` from the environment in `src/db/index.ts`, while `drizzle.config.json` currently contains a hard-coded local PostgreSQL URL. Align the migration/tooling configuration with the intended development and deployment environments. Never commit real credentials.

## Other work before a real launch

- Add automated tests for product queries, cart behavior, checkout validation, and database operations.
- Add server-side validation and abuse protection to public API routes.
- Confirm that checkout creates and stores orders safely.
- Integrate and test a payment provider before accepting payments.
- Replace placeholder contact information, pricing, shipping statements, and sample testimonials with verified business information.
- Add privacy, returns, delivery, and terms information appropriate to the business and local law.
- Verify accessibility, responsive behavior, and error handling.
- Set up monitoring, backups, and a documented recovery process.

## Reporting an issue

When reporting a limitation, include the affected route or file, steps to reproduce, expected behavior, and actual behavior. Do not post secrets or personal customer data.
