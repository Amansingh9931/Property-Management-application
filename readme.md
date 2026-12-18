# Homewise Property Management

An MVP owner dashboard and Express API foundation for managing properties, units, leases, rent invoices, payments, and maintenance requests.

## Run locally

1. Start the API: `cd Backend && npm start` (runs on `http://localhost:4000`).
2. Start the dashboard: `cd Frontend && npm run dev`.

The API exposes a demo login at `POST /api/auth/login` (with an `email`), then accepts the returned bearer token for `/api/dashboard`, `/api/properties`, `/api/units`, `/api/leases`, `/api/invoices`, `/api/payments`, `/api/maintenance`, `/api/expenses`, `/api/documents`, and `/api/notifications`.

## Current MVP boundary

The UI is a responsive owner workspace with property onboarding, searchable unit status, rent collection, activity, and maintenance views. The API uses the PRD-aligned in-memory model layer in `Backend/models/` for users, properties, units, leases, invoices, payments, maintenance requests, expenses, documents, notifications, and audit logs. Each entity has its own model definition, with shared CRUD behavior in `models/base.js`. PostgreSQL/Prisma, Redis jobs, S3 storage, Razorpay webhooks, and provider-backed notifications are the next production integrations described in the architecture.
