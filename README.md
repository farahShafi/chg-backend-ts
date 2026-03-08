# Healthcare Provider Management System (HPMS)

A multi-tenant REST API for managing healthcare providers, credentials, availability schedules, patients, and appointments. Built with Node.js, TypeScript, Express, TypeORM, and PostgreSQL.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Express 5 |
| ORM | TypeORM |
| Database | PostgreSQL |
| API Docs | Swagger UI (`/api-docs`) |

---

## Architecture

```
src/
├── entities/          # TypeORM database models
├── dtos/              # Request/response shape definitions
├── interfaces/        # Contracts for repositories and services
├── repositories/      # Database access layer (one per entity)
├── services/          # Business logic layer
├── controllers/       # HTTP handler layer
├── routes/            # Express route definitions
├── middleware/        # Tenant extraction, error handling
├── migrations/        # Database schema migrations
└── seeds/             # Development seed data
```

**Request flow:**
```
HTTP Request → Middleware → Controller → Service → Repository → PostgreSQL
```

**Multi-tenancy:** every request requires an `x-tenant-id` header (UUID). All queries are scoped to that tenant — data is never shared across tenants.

---

## Domain Model

```
Provider (DOCTOR | NURSE | CLINIC)
  ├── Credentials     (LICENSE, BOARD_CERTIFICATION, MEDICAL_DEGREE, DEA_REGISTRATION)
  └── Availability    (weekly recurring slots by day of week)

Patient
  └── Appointments ──── Provider
                         (SCHEDULED | COMPLETED | CANCELLED | NO_SHOW)

AuditLog              (every write operation is recorded)
```

---

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env` file in the project root:

```env
DATABASE_URL=postgres://user:password@localhost:5432/hpms
PORT=3000
```

### 3. Set up the database

```bash
# Drop existing schema and run migrations fresh
npm run db:fresh
```

### 4. Seed development data

```bash
npm run seed
```

This creates:
- **60 providers** (40 on tenant-A, 20 on tenant-B) — mix of DOCTOR, NURSE, CLINIC
- **~110 credentials** across providers
- **~250 availability slots** (Mon–Fri schedules)
- **60 patients** (40 on tenant-A, 20 on tenant-B)
- **240 appointments** (past + future, mixed statuses)

**Test tenant IDs:**
```
Tenant A (larger dataset): 11111111-1111-1111-1111-111111111111
Tenant B:                  22222222-2222-2222-2222-222222222222
```

### 5. Start the server

```bash
npm run dev      # development (hot reload)
npm start        # production
```

API is available at `http://localhost:3000`
Swagger UI is available at `http://localhost:3000/api-docs`

---

## API Reference

All endpoints require:
```
x-tenant-id: <uuid>
```

---

### Providers

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/v1/providers` | List providers (paginated) |
| `POST` | `/v1/providers` | Create a provider |
| `GET` | `/v1/providers/:id` | Get provider by ID |
| `PATCH` | `/v1/providers/:id/status` | Update provider status |
| `GET` | `/v1/providers/:id/schedule` | Get appointments for a provider within a date range |

#### Pagination — `GET /v1/providers`

```
GET /v1/providers?page=1&limit=10
```

Response:
```json
{
  "data": [ ...providers... ],
  "pagination": {
    "total": 40,
    "page": 1,
    "limit": 10,
    "totalPages": 4
  }
}
```

#### Provider Schedule — `GET /v1/providers/:id/schedule`

```
GET /v1/providers/:id/schedule?startDate=2026-03-01&endDate=2026-03-31
```

Response:
```json
{
  "provider": { "id": "...", "name": "Dr. Jane Smith", "type": "DOCTOR", "speciality": "Cardiology" },
  "startDate": "2026-03-01",
  "endDate": "2026-03-31",
  "appointments": [
    {
      "id": "...",
      "scheduledAt": "2026-03-10T09:00:00Z",
      "durationMinutes": 30,
      "status": "SCHEDULED",
      "patient": { "id": "...", "name": "John Doe", "email": "...", "phone": "..." }
    }
  ]
}
```

---

### Credentials

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/v1/providers/:providerId/credentials` | List provider credentials |
| `POST` | `/v1/providers/:providerId/credentials` | Add a credential |

```json
// POST body
{
  "credentialType": "LICENSE",
  "issuingAuthority": "State Medical Board",
  "licenseNumber": "LIC-12345",
  "issueDate": "2020-01-15",
  "expiryDate": "2027-01-15"
}
```

Credential types: `MEDICAL_DEGREE` `BOARD_CERTIFICATION` `LICENSE` `DEA_REGISTRATION` `OTHER`

---

### Availability

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/v1/providers/:providerId/availability` | Get weekly schedule |
| `POST` | `/v1/providers/:providerId/availability` | Add availability slot |

```json
// POST body — dayOfWeek: 0=Sunday, 6=Saturday
{
  "dayOfWeek": 1,
  "startTime": "09:00:00",
  "endTime": "17:00:00",
  "isAvailable": true
}
```

Results are ordered by `dayOfWeek ASC, startTime ASC`.

---

### Patients

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/v1/patients` | List patients |
| `POST` | `/v1/patients` | Create a patient |
| `GET` | `/v1/patients/:id` | Get patient by ID |

```json
// POST body
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1-555-0100",
  "dateOfBirth": "1985-06-20"
}
```

---

### Appointments

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/v1/appointments` | List all appointments |
| `POST` | `/v1/appointments` | Book an appointment |
| `GET` | `/v1/appointments/:id` | Get appointment by ID |
| `PATCH` | `/v1/appointments/:id/status` | Update appointment status |

```json
// POST body
{
  "providerId": "uuid",
  "patientId": "uuid",
  "scheduledAt": "2026-03-10T10:00:00Z",
  "durationMinutes": 30,
  "notes": "Follow-up visit"
}
```

```json
// PATCH /appointments/:id/status body
{ "status": "COMPLETED" }
```

Appointment statuses: `SCHEDULED` `COMPLETED` `CANCELLED` `NO_SHOW`

---

## NPM Scripts

```bash
npm run dev               # Start dev server with hot reload
npm run build             # Compile TypeScript
npm start                 # Run compiled output

npm run migration:run     # Apply pending migrations
npm run migration:revert  # Roll back last migration
npm run db:fresh          # Drop all tables + re-run migrations (dev reset)

npm run seed              # Populate database with bulk development data
```

---

## Audit Logging

Every write operation (create, status update) automatically writes an entry to the `audit_logs` table within the same transaction. If either the main write or the audit log fails, both are rolled back.

```
entity: "provider" | "credential" | "availability" | "patient" | "appointment"
action: "created" | "status_updated:ACTIVE" | "status_updated:COMPLETED" | ...
```

---

## Concurrency

| Scenario | Strategy |
|---|---|
| Create provider + audit log | **Transaction** — atomic, rolls back if either fails |
| Two users updating the same record | **Optimistic locking** — add `@VersionColumn()` to entity, returns 409 on conflict |
| High-contention booking (same slot) | **Pessimistic locking** — `SELECT FOR UPDATE` locks the row at read time |
| Bulk background processing | **Skip Locked** — workers skip already-locked rows, no double-processing |
