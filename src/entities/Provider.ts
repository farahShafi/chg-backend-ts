import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
  Index,
} from "typeorm";

export enum ProviderType {
  DOCTOR = "DOCTOR",
  NURSE = "NURSE",
  CLINIC = "CLINIC",
}

export enum ProviderStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  SUSPENDED = "SUSPENDED",
}

@Entity("providers")
@Unique(["tenantId", "email"])
export class Provider {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  @Index()
  tenantId!: string;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ type: "enum", enum: ProviderType })
  type!: ProviderType;

  @Column()
  speciality!: string;

  @Column({ nullable: true })
  licenseNumber?: string;

  @Column({ type: "enum", enum: ProviderStatus, default: ProviderStatus.ACTIVE })
  status!: ProviderStatus;

  @CreateDateColumn()
  createdAt!: Date;
}
