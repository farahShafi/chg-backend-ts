import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Provider } from "./entities/Provider";
import { Credential } from "./entities/Credential";
import { Availability } from "./entities/Availability";
import { Patient } from "./entities/Patient";
import { Appointment } from "./entities/Appointment";
import { AuditLog } from "./entities/AuditLog";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false,
  logging: false,
  entities: [Provider, Credential, Availability, Patient, Appointment, AuditLog],
  migrations: ["src/migrations/*.ts"],
});
