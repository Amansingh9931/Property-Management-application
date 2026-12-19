# Property Management Application - TODO

## Completed

- [x] Create a React landing page with the existing PROMA design.
- [x] Add public, guest-only, and protected routes.
- [x] Add login, signup, onboarding, dashboard, tenant, and vendor pages.
- [x] Add role-based redirects for owner, manager, admin, tenant, and vendor.
- [x] Add JWT session storage and demo-account login.
- [x] Add a `usr_demo` live-preview flow with a demo banner.
- [x] Add a first-property onboarding flow.
- [x] Add PRD-aligned backend model definitions for:
  - [x] Users
  - [x] Properties
  - [x] Units
  - [x] Leases
  - [x] Invoices
  - [x] Payments
  - [x] Maintenance requests
  - [x] Expenses
  - [x] Documents
  - [x] Notifications
  - [x] Audit logs
- [x] Add shared in-memory CRUD behavior in `Backend/models/base.js`.
- [x] Add model registration in `Backend/models/index.js`.
- [x] Connect the Express API to the model layer.
- [x] Preserve seeded demo relationships across properties, units, leases, payments, and maintenance.

## Phase 1 - Database and Persistence

- [ ] Add Prisma to the backend.
- [ ] Create a PostgreSQL Prisma schema for every PRD entity.
- [ ] Add foreign keys and indexes for entity relationships.
- [ ] Add initial database migrations.
- [ ] Add a Prisma database client and environment configuration.
- [ ] Replace `InMemoryModel` usage with Prisma repositories or services.
- [ ] Seed development/demo data through Prisma.
- [ ] Add database connection error handling and graceful shutdown.

## Phase 2 - Authentication and Authorization

- [ ] Store password hashes using Argon2 or bcrypt.
- [ ] Verify email/password during login.
- [ ] Reject duplicate user emails.
- [ ] Add refresh-token storage and rotation.
- [ ] Add logout and token revocation.
- [ ] Add email, phone OTP, and Google authentication if included in the MVP.
- [ ] Add tenant and staff invitation flows.
- [ ] Add owner, manager, tenant, vendor, and admin role checks.
- [ ] Add resource-level authorization:
  - [ ] Owners can access only their properties.
  - [ ] Managers can access only assigned properties and owners.
  - [ ] Tenants can access only their lease, invoices, documents, and requests.
  - [ ] Vendors can access only assigned maintenance requests.
  - [ ] Admins can access platform administration data.
- [ ] Add audit entries for authentication and permission changes.

## Phase 3 - Complete CRUD and Validation

- [ ] Add `GET /api/:resource/:id`.
- [ ] Add `PATCH /api/:resource/:id`.
- [ ] Add `DELETE /api/:resource/:id`.
- [ ] Validate request payloads with Zod, Joi, or express-validator.
- [ ] Validate entity relationships and foreign keys.
- [ ] Return consistent validation, authorization, not-found, and server errors.
- [ ] Add pagination, sorting, and filtering to collection endpoints.
- [ ] Add owner/property scoping to collection queries.
- [ ] Add model-level enum validation for statuses and roles.

## Phase 4 - Core Domain Workflows

- [ ] Create a lease and invite the tenant.
- [ ] Accept a lease in the tenant portal.
- [ ] Update unit occupancy when a lease starts or ends.
- [ ] Renew, terminate, and close leases.
- [ ] Add lease expiry alerts at 60, 30, and 7 days.
- [ ] Generate monthly rent invoices.
- [ ] Apply late-fee rules.
- [ ] Record offline payments.
- [ ] Create receipts and update invoice/payment ledgers.
- [ ] Track security deposits and settlement.
- [ ] Implement maintenance workflow:
  - [ ] Submitted
  - [ ] Acknowledged
  - [ ] Assigned
  - [ ] In Progress
  - [ ] Resolved
  - [ ] Closed
- [ ] Assign maintenance requests to vendors.
- [ ] Add maintenance costs and tenant feedback/rating.
- [ ] Add expense creation and property-level reporting.

## Phase 5 - Frontend API Integration

- [ ] Replace localStorage property state with backend API calls.
- [ ] Fetch dashboard metrics from `/api/dashboard`.
- [ ] Connect property and unit screens to `/api/properties` and `/api/units`.
- [ ] Connect lease screens to `/api/leases`.
- [ ] Connect payment screens to `/api/invoices` and `/api/payments`.
- [ ] Connect maintenance screens to `/api/maintenance`.
- [ ] Connect tenant portal data to tenant-scoped API responses.
- [ ] Connect vendor portal assignments and status updates.
- [ ] Add loading, error, empty, and retry states.
- [ ] Add TanStack Query for caching and refetching.
- [ ] Remove static/mock dashboard data.

## Phase 6 - Integrations

- [ ] Add Razorpay payment creation and verification.
- [ ] Add Razorpay webhook signature verification.
- [ ] Add idempotency keys to prevent duplicate payments.
- [ ] Add S3 or Cloudinary storage for documents and photos.
- [ ] Add presigned upload/download URLs.
- [ ] Add receipt PDF generation.
- [ ] Add lease PDF generation.
- [ ] Add email notifications through SES or Resend.
- [ ] Add SMS/WhatsApp notifications through MSG91 or Twilio.
- [ ] Add push notifications with Firebase Cloud Messaging.
- [ ] Add Redis and BullMQ for monthly invoices and reminders.
- [ ] Add scheduled lease-expiry and rent-due jobs.

## Phase 7 - Security, Audit, and Reliability

- [ ] Add Helmet secure headers.
- [ ] Add rate limiting.
- [ ] Add request-size limits and safe JSON parsing.
- [ ] Add centralized logging and error monitoring.
- [ ] Add audit logging for lease, payment, document, and permission changes.
- [ ] Add document permissions and version history.
- [ ] Add encrypted document storage and secure access controls.
- [ ] Add database backups and restore testing.
- [ ] Add health/readiness checks.
- [ ] Add graceful API shutdown.

## Phase 8 - Testing

- [ ] Add unit tests for models and domain services.
- [ ] Add Supertest API tests.
- [ ] Test authentication and refresh-token behavior.
- [ ] Test role and resource-level authorization.
- [ ] Test entity relationships and validation.
- [ ] Test lease, invoice, payment, and maintenance workflows.
- [ ] Add Playwright end-to-end tests.
- [ ] Add frontend accessibility checks.

## Phase 9 - DevOps and Deployment

- [ ] Add Dockerfiles for frontend and backend.
- [ ] Add Docker Compose for local development.
- [ ] Add GitHub Actions CI/CD.
- [ ] Add separate development, staging, and production environments.
- [ ] Add deployment configuration for frontend and backend.
- [ ] Add managed PostgreSQL and Redis configuration.
- [ ] Add monitoring with Grafana/Prometheus or CloudWatch.
- [ ] Add Sentry error tracking.
- [ ] Document production environment variables and runbooks.

## Recommended Next Task

Start with **Prisma/PostgreSQL persistence**, then add **password authentication and resource-level RBAC**. This establishes the database and security foundation needed by the remaining workflows.
