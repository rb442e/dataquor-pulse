# Share one domain model and PostgreSQL database

Discovery, editorial review and publication share decisions about the same candidates. Keep these rules in a modular monolith in a TypeScript monorepo, with separate web, API, worker and admin entry points. PostgreSQL keeps editorial history, full-text search and vector retrieval together without a separate search service.

## Consequences

A worker can run independently while applying the same selection rules as the admin application. Choosing PostgreSQL does not settle the job scheduler.
