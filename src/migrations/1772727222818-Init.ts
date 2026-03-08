import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1772727222818 implements MigrationInterface {
  name = "Init1772727222818";

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Providers
    await queryRunner.query(`
      CREATE TYPE "provider_type_enum" AS ENUM ('DOCTOR', 'NURSE', 'CLINIC')
    `);
    await queryRunner.query(`
      CREATE TYPE "provider_status_enum" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED')
    `);
    await queryRunner.query(`
      CREATE TABLE "providers" (
        "id"            uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"      uuid NOT NULL,
        "name"          character varying NOT NULL,
        "email"         character varying NOT NULL,
        "phone"         character varying,
        "type"          "provider_type_enum" NOT NULL,
        "speciality"    character varying NOT NULL,
        "licenseNumber" character varying,
        "status"        "provider_status_enum" NOT NULL DEFAULT 'ACTIVE',
        "createdAt"     TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_providers_tenantId_email" UNIQUE ("tenantId", "email"),
        CONSTRAINT "PK_providers" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_providers_tenantId" ON "providers" ("tenantId")`);

    // Credentials
    await queryRunner.query(`
      CREATE TYPE "credential_type_enum" AS ENUM ('MEDICAL_DEGREE', 'BOARD_CERTIFICATION', 'LICENSE', 'DEA_REGISTRATION', 'OTHER')
    `);
    await queryRunner.query(`
      CREATE TYPE "credential_status_enum" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED')
    `);
    await queryRunner.query(`
      CREATE TABLE "credentials" (
        "id"               uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"         uuid NOT NULL,
        "providerId"       uuid NOT NULL,
        "credentialType"   "credential_type_enum" NOT NULL,
        "issuingAuthority" character varying NOT NULL,
        "licenseNumber"    character varying NOT NULL,
        "issueDate"        date NOT NULL,
        "expiryDate"       date NOT NULL,
        "status"           "credential_status_enum" NOT NULL DEFAULT 'ACTIVE',
        "createdAt"        TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_credentials" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_credentials_tenantId"   ON "credentials" ("tenantId")`);
    await queryRunner.query(`CREATE INDEX "IDX_credentials_providerId" ON "credentials" ("providerId")`);

    // Availability
    await queryRunner.query(`
      CREATE TABLE "availability" (
        "id"          uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"    uuid NOT NULL,
        "providerId"  uuid NOT NULL,
        "dayOfWeek"   integer NOT NULL,
        "startTime"   time NOT NULL,
        "endTime"     time NOT NULL,
        "isAvailable" boolean NOT NULL DEFAULT true,
        "createdAt"   TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_availability" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_availability_tenantId"   ON "availability" ("tenantId")`);
    await queryRunner.query(`CREATE INDEX "IDX_availability_providerId" ON "availability" ("providerId")`);

    // Patients
    await queryRunner.query(`
      CREATE TABLE "patients" (
        "id"          uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"    uuid NOT NULL,
        "name"        character varying NOT NULL,
        "email"       character varying NOT NULL,
        "phone"       character varying,
        "dateOfBirth" date,
        "createdAt"   TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_patients_tenantId_email" UNIQUE ("tenantId", "email"),
        CONSTRAINT "PK_patients" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_patients_tenantId" ON "patients" ("tenantId")`);

    // Appointments
    await queryRunner.query(`
      CREATE TYPE "appointment_status_enum" AS ENUM ('SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW')
    `);
    await queryRunner.query(`
      CREATE TABLE "appointments" (
        "id"              uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"        uuid NOT NULL,
        "providerId"      uuid NOT NULL,
        "patientId"       uuid NOT NULL,
        "scheduledAt"     TIMESTAMPTZ NOT NULL,
        "durationMinutes" integer NOT NULL DEFAULT 30,
        "status"          "appointment_status_enum" NOT NULL DEFAULT 'SCHEDULED',
        "notes"           text,
        "createdAt"       TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_appointments" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_appointments_tenantId"   ON "appointments" ("tenantId")`);
    await queryRunner.query(`CREATE INDEX "IDX_appointments_providerId" ON "appointments" ("providerId")`);
    await queryRunner.query(`CREATE INDEX "IDX_appointments_patientId"  ON "appointments" ("patientId")`);

    // Audit Logs
    await queryRunner.query(`
      CREATE TABLE "audit_logs" (
        "id"        uuid NOT NULL DEFAULT uuid_generate_v4(),
        "tenantId"  uuid NOT NULL,
        "entity"    character varying NOT NULL,
        "entityId"  uuid NOT NULL,
        "action"    character varying NOT NULL,
        "craetedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_audit_logs" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_audit_logs_tenantId" ON "audit_logs" ("tenantId")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_audit_logs_tenantId"`);
    await queryRunner.query(`DROP TABLE "audit_logs"`);
    await queryRunner.query(`DROP INDEX "IDX_appointments_patientId"`);
    await queryRunner.query(`DROP INDEX "IDX_appointments_providerId"`);
    await queryRunner.query(`DROP INDEX "IDX_appointments_tenantId"`);
    await queryRunner.query(`DROP TABLE "appointments"`);
    await queryRunner.query(`DROP TYPE "appointment_status_enum"`);
    await queryRunner.query(`DROP INDEX "IDX_patients_tenantId"`);
    await queryRunner.query(`DROP TABLE "patients"`);
    await queryRunner.query(`DROP INDEX "IDX_availability_providerId"`);
    await queryRunner.query(`DROP INDEX "IDX_availability_tenantId"`);
    await queryRunner.query(`DROP TABLE "availability"`);
    await queryRunner.query(`DROP INDEX "IDX_credentials_providerId"`);
    await queryRunner.query(`DROP INDEX "IDX_credentials_tenantId"`);
    await queryRunner.query(`DROP TABLE "credentials"`);
    await queryRunner.query(`DROP TYPE "credential_status_enum"`);
    await queryRunner.query(`DROP TYPE "credential_type_enum"`);
    await queryRunner.query(`DROP INDEX "IDX_providers_tenantId"`);
    await queryRunner.query(`DROP TABLE "providers"`);
    await queryRunner.query(`DROP TYPE "provider_status_enum"`);
    await queryRunner.query(`DROP TYPE "provider_type_enum"`);
  }
}
