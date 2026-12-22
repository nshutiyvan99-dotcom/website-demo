# Contributing to Sixline Ltd

Thank you for considering a contribution. This project is a developing e-commerce prototype for stationery, office supplies, and printing services.

## Before you start

1. Read the project [README](README.md) and the known limitations documented there.
2. Search existing issues and pull requests before opening a new one.
3. For a significant change, open an issue first to discuss the problem and proposed approach.
4. Never include passwords, database URLs, API keys, customer information, or other secrets in commits or screenshots.

## Development setup

Follow the local setup instructions in the README. Use a disposable local PostgreSQL database for development.

The seed routine currently clears the categories, products, and reviews tables before inserting demo data. Never run it against a production or shared database.

## Suggested contribution areas

- Accessibility and keyboard navigation
- Mobile and responsive layout improvements
- Product search, filtering, and catalogue usability
- Cart and checkout validation
- Tests for database queries and user-facing components
- Secure order processing and payment-provider integration
- Database migrations and safer demo-data seeding
- Documentation and deployment automation

## Pull request process

- Create a feature branch from `main`.
- Keep each pull request focused on one change.
- Explain the problem, the solution, and any user-visible impact.
- Include screenshots for visual changes where useful.
- Add or update tests when behavior changes.
- Run the checks relevant to your change:

```bash
npm run lint
npm run typecheck
npm run build
```

- Clearly state any checks you could not run and why.
- Do not claim a feature is production-ready unless it has been tested in a production-like environment.

## Commit messages

Use short, descriptive commit messages, for example:

- `fix: validate checkout contact details`
- `docs: explain local database setup`
- `feat: add accessible product filters`

## Code style

- Follow the existing TypeScript and React patterns.
- Prefer clear names and small, focused components.
- Keep secrets and environment-specific configuration out of source control.
- Avoid adding dependencies unless they solve a clear problem.

Thank you for helping improve the project.
