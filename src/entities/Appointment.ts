import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

export enum AppointmentStatus {
  SCHEDULED = "SCHEDULED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  NO_SHOW = "NO_SHOW",
}

@Entity("appointments")
export class Appointment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  @Index()
  tenantId!: string;

  @Column("uuid")
  @Index()
  providerId!: string;

  @Column("uuid")
  @Index()
  patientId!: string;

  @Column({ type: "timestamptz" })
  scheduledAt!: Date;

  @Column({ type: "int", default: 30 })
  durationMinutes!: number;

  @Column({ type: "enum", enum: AppointmentStatus, default: AppointmentStatus.SCHEDULED })
  status!: AppointmentStatus;

  @Column({ type: "text", nullable: true })
  notes?: string;

  @CreateDateColumn()
  createdAt!: Date;
}
