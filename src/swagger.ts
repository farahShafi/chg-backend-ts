import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Healthcare Provider Management System API",
      version: "1.0.0",
    },
    components: {
      schemas: {
        // ── Providers ─────────────────────────────────────────────────────────
        CreateProviderDto: {
          type: "object",
          required: ["name", "email", "type", "speciality"],
          properties: {
            name: { type: "string", example: "Dr. Jane Smith" },
            email: { type: "string", format: "email", example: "jane@example.com" },
            phone: { type: "string", example: "+1-555-0100" },
            type: { type: "string", enum: ["DOCTOR", "NURSE", "CLINIC"], example: "DOCTOR" },
            speciality: { type: "string", example: "Cardiology" },
            licenseNumber: { type: "string", example: "MD-12345" },
          },
        },
        UpdateProviderStatusDto: {
          type: "object",
          required: ["status"],
          properties: {
            status: { type: "string", enum: ["ACTIVE", "INACTIVE", "SUSPENDED"] },
          },
        },
        Provider: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            tenantId: { type: "string", format: "uuid" },
            name: { type: "string" },
            email: { type: "string" },
            phone: { type: "string" },
            type: { type: "string", enum: ["DOCTOR", "NURSE", "CLINIC"] },
            speciality: { type: "string" },
            licenseNumber: { type: "string" },
            status: { type: "string", enum: ["ACTIVE", "INACTIVE", "SUSPENDED"] },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        // ── Credentials ───────────────────────────────────────────────────────
        CreateCredentialDto: {
          type: "object",
          required: ["credentialType", "issuingAuthority", "licenseNumber", "issueDate", "expiryDate"],
          properties: {
            credentialType: {
              type: "string",
              enum: ["MEDICAL_DEGREE", "BOARD_CERTIFICATION", "LICENSE", "DEA_REGISTRATION", "OTHER"],
              example: "LICENSE",
            },
            issuingAuthority: { type: "string", example: "State Medical Board" },
            licenseNumber: { type: "string", example: "LIC-98765" },
            issueDate: { type: "string", format: "date", example: "2020-01-15" },
            expiryDate: { type: "string", format: "date", example: "2025-01-15" },
          },
        },
        Credential: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            tenantId: { type: "string", format: "uuid" },
            providerId: { type: "string", format: "uuid" },
            credentialType: { type: "string" },
            issuingAuthority: { type: "string" },
            licenseNumber: { type: "string" },
            issueDate: { type: "string", format: "date" },
            expiryDate: { type: "string", format: "date" },
            status: { type: "string", enum: ["ACTIVE", "EXPIRED", "REVOKED"] },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        // ── Availability ──────────────────────────────────────────────────────
        CreateAvailabilityDto: {
          type: "object",
          required: ["dayOfWeek", "startTime", "endTime"],
          properties: {
            dayOfWeek: { type: "integer", minimum: 0, maximum: 6, example: 1, description: "0=Sunday, 6=Saturday" },
            startTime: { type: "string", example: "09:00:00" },
            endTime: { type: "string", example: "17:00:00" },
            isAvailable: { type: "boolean", example: true },
          },
        },
        Availability: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            tenantId: { type: "string", format: "uuid" },
            providerId: { type: "string", format: "uuid" },
            dayOfWeek: { type: "integer" },
            startTime: { type: "string" },
            endTime: { type: "string" },
            isAvailable: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        // ── Patients ──────────────────────────────────────────────────────────
        CreatePatientDto: {
          type: "object",
          required: ["name", "email"],
          properties: {
            name: { type: "string", example: "John Doe" },
            email: { type: "string", format: "email", example: "john@example.com" },
            phone: { type: "string", example: "+1-555-0200" },
            dateOfBirth: { type: "string", format: "date", example: "1985-06-20" },
          },
        },
        Patient: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            tenantId: { type: "string", format: "uuid" },
            name: { type: "string" },
            email: { type: "string" },
            phone: { type: "string" },
            dateOfBirth: { type: "string", format: "date" },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        // ── Appointments ──────────────────────────────────────────────────────
        CreateAppointmentDto: {
          type: "object",
          required: ["providerId", "patientId", "scheduledAt"],
          properties: {
            providerId: { type: "string", format: "uuid" },
            patientId: { type: "string", format: "uuid" },
            scheduledAt: { type: "string", format: "date-time", example: "2026-03-10T10:00:00Z" },
            durationMinutes: { type: "integer", example: 30 },
            notes: { type: "string", example: "Follow-up visit" },
          },
        },
        UpdateAppointmentStatusDto: {
          type: "object",
          required: ["status"],
          properties: {
            status: { type: "string", enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"] },
          },
        },
        Appointment: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            tenantId: { type: "string", format: "uuid" },
            providerId: { type: "string", format: "uuid" },
            patientId: { type: "string", format: "uuid" },
            scheduledAt: { type: "string", format: "date-time" },
            durationMinutes: { type: "integer" },
            status: { type: "string", enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"] },
            notes: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
      },
      parameters: {
        TenantId: {
          in: "header",
          name: "x-tenant-id",
          required: true,
          schema: { type: "string", format: "uuid" },
          description: "Tenant identifier",
        },
        ProviderId: {
          in: "path",
          name: "providerId",
          required: true,
          schema: { type: "string", format: "uuid" },
          description: "Provider ID",
        },
        ResourceId: {
          in: "path",
          name: "id",
          required: true,
          schema: { type: "string", format: "uuid" },
          description: "Resource ID",
        },
      },
    },
    paths: {
      // ── Providers ───────────────────────────────────────────────────────────
      "/v1/providers": {
        get: {
          summary: "List all providers (paginated)",
          tags: ["Providers"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { in: "query", name: "page",  schema: { type: "integer", default: 1,  minimum: 1 },   description: "Page number" },
            { in: "query", name: "limit", schema: { type: "integer", default: 10, minimum: 1, maximum: 100 }, description: "Results per page" },
          ],
          responses: {
            200: {
              description: "Paginated list of providers",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      data: { type: "array", items: { $ref: "#/components/schemas/Provider" } },
                      pagination: {
                        type: "object",
                        properties: {
                          total:      { type: "integer", example: 40 },
                          page:       { type: "integer", example: 1 },
                          limit:      { type: "integer", example: 10 },
                          totalPages: { type: "integer", example: 4 },
                        },
                      },
                    },
                  },
                },
              },
            },
            400: { description: "Tenant ID missing" },
          },
        },
        post: {
          summary: "Create a provider",
          tags: ["Providers"],
          parameters: [{ $ref: "#/components/parameters/TenantId" }],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateProviderDto" } } },
          },
          responses: {
            201: {
              description: "Provider created",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Provider" } } },
            },
            400: { description: "Tenant ID missing" },
          },
        },
      },
      "/v1/providers/{id}": {
        get: {
          summary: "Get a provider by ID",
          tags: ["Providers"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
          ],
          responses: {
            200: {
              description: "Provider found",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Provider" } } },
            },
            404: { description: "Provider not found" },
          },
        },
      },
      "/v1/providers/{id}/status": {
        patch: {
          summary: "Update provider status",
          tags: ["Providers"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
          ],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/UpdateProviderStatusDto" } } },
          },
          responses: {
            200: {
              description: "Status updated",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Provider" } } },
            },
            404: { description: "Provider not found" },
          },
        },
      },

      // ── Provider Schedule ───────────────────────────────────────────────────
      "/v1/providers/{id}/schedule": {
        get: {
          summary: "Get all appointments for a provider within a date range",
          tags: ["Providers"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
            {
              in: "query",
              name: "startDate",
              required: true,
              schema: { type: "string", format: "date", example: "2026-03-01" },
              description: "Start date (YYYY-MM-DD, inclusive)",
            },
            {
              in: "query",
              name: "endDate",
              required: true,
              schema: { type: "string", format: "date", example: "2026-03-31" },
              description: "End date (YYYY-MM-DD, inclusive)",
            },
          ],
          responses: {
            200: {
              description: "Provider schedule with appointments and patient details",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      provider: { $ref: "#/components/schemas/Provider" },
                      startDate: { type: "string", format: "date" },
                      endDate: { type: "string", format: "date" },
                      appointments: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            id: { type: "string", format: "uuid" },
                            scheduledAt: { type: "string", format: "date-time" },
                            durationMinutes: { type: "integer" },
                            status: { type: "string", enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"] },
                            notes: { type: "string" },
                            patient: { $ref: "#/components/schemas/Patient" },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            400: { description: "Missing or invalid date params" },
            404: { description: "Provider not found" },
          },
        },
      },

      // ── Credentials ─────────────────────────────────────────────────────────
      "/v1/providers/{providerId}/credentials": {
        get: {
          summary: "List credentials for a provider",
          tags: ["Credentials"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ProviderId" },
          ],
          responses: {
            200: {
              description: "List of credentials",
              content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Credential" } } } },
            },
            404: { description: "Provider not found" },
          },
        },
        post: {
          summary: "Add a credential to a provider",
          tags: ["Credentials"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ProviderId" },
          ],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateCredentialDto" } } },
          },
          responses: {
            201: {
              description: "Credential added",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Credential" } } },
            },
            404: { description: "Provider not found" },
          },
        },
      },

      // ── Availability ────────────────────────────────────────────────────────
      "/v1/providers/{providerId}/availability": {
        get: {
          summary: "Get availability schedule for a provider",
          tags: ["Availability"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ProviderId" },
          ],
          responses: {
            200: {
              description: "Availability slots",
              content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Availability" } } } },
            },
            404: { description: "Provider not found" },
          },
        },
        post: {
          summary: "Add an availability slot for a provider",
          tags: ["Availability"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ProviderId" },
          ],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateAvailabilityDto" } } },
          },
          responses: {
            201: {
              description: "Availability slot created",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Availability" } } },
            },
            400: { description: "Invalid dayOfWeek" },
            404: { description: "Provider not found" },
          },
        },
      },

      // ── Patients ────────────────────────────────────────────────────────────
      "/v1/patients": {
        get: {
          summary: "List all patients",
          tags: ["Patients"],
          parameters: [{ $ref: "#/components/parameters/TenantId" }],
          responses: {
            200: {
              description: "List of patients",
              content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Patient" } } } },
            },
          },
        },
        post: {
          summary: "Create a patient",
          tags: ["Patients"],
          parameters: [{ $ref: "#/components/parameters/TenantId" }],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreatePatientDto" } } },
          },
          responses: {
            201: {
              description: "Patient created",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Patient" } } },
            },
          },
        },
      },
      "/v1/patients/{id}": {
        get: {
          summary: "Get a patient by ID",
          tags: ["Patients"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
          ],
          responses: {
            200: {
              description: "Patient found",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Patient" } } },
            },
            404: { description: "Patient not found" },
          },
        },
      },

      // ── Appointments ────────────────────────────────────────────────────────
      "/v1/appointments": {
        get: {
          summary: "List all appointments",
          tags: ["Appointments"],
          parameters: [{ $ref: "#/components/parameters/TenantId" }],
          responses: {
            200: {
              description: "List of appointments",
              content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Appointment" } } } },
            },
          },
        },
        post: {
          summary: "Book an appointment",
          tags: ["Appointments"],
          parameters: [{ $ref: "#/components/parameters/TenantId" }],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/CreateAppointmentDto" } } },
          },
          responses: {
            201: {
              description: "Appointment created",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Appointment" } } },
            },
            404: { description: "Provider or patient not found" },
          },
        },
      },
      "/v1/appointments/{id}": {
        get: {
          summary: "Get an appointment by ID",
          tags: ["Appointments"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
          ],
          responses: {
            200: {
              description: "Appointment found",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Appointment" } } },
            },
            404: { description: "Appointment not found" },
          },
        },
      },
      "/v1/appointments/{id}/status": {
        patch: {
          summary: "Update appointment status",
          tags: ["Appointments"],
          parameters: [
            { $ref: "#/components/parameters/TenantId" },
            { $ref: "#/components/parameters/ResourceId" },
          ],
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/UpdateAppointmentStatusDto" } } },
          },
          responses: {
            200: {
              description: "Status updated",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Appointment" } } },
            },
            404: { description: "Appointment not found" },
          },
        },
      },
    },
  },
  apis: [],
};

export const swaggerSpec = swaggerJsdoc(options);
