# Homewise Property Management

An MVP owner dashboard and Express API foundation for managing properties, units, leases, rent invoices, payments, and maintenance requests.

## Run locally

1. Start the API: `cd Backend && npm start` (runs on `http://localhost:4000`).
2. Start the dashboard: `cd Frontend && npm run dev`.

The API exposes a demo login at `POST /api/auth/login` (with an `email`), then accepts the returned bearer token for `/api/dashboard`, `/api/properties`, `/api/units`, `/api/leases`, `/api/invoices`, and `/api/maintenance`.

## Current MVP boundary

The UI is a responsive owner workspace with property onboarding, searchable unit status, rent collection, activity, and maintenance views. The API currently uses seeded in-memory demo data so it can run without infrastructure. PostgreSQL/Prisma, Redis jobs, S3 storage, Razorpay webhooks, and provider-backed notifications are the next production integrations described in the architecture.
