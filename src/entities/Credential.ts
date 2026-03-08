import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

export enum CredentialType {
  MEDICAL_DEGREE = "MEDICAL_DEGREE",
  BOARD_CERTIFICATION = "BOARD_CERTIFICATION",
  LICENSE = "LICENSE",
  DEA_REGISTRATION = "DEA_REGISTRATION",
  OTHER = "OTHER",
}

export enum CredentialStatus {
  ACTIVE = "ACTIVE",
  EXPIRED = "EXPIRED",
  REVOKED = "REVOKED",
}

@Entity("credentials")
export class Credential {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  @Index()
  tenantId!: string;

  @Column("uuid")
  @Index()
  providerId!: string;

  @Column({ type: "enum", enum: CredentialType })
  credentialType!: CredentialType;

  @Column()
  issuingAuthority!: string;

  @Column()
  licenseNumber!: string;

  @Column({ type: "date" })
  issueDate!: string;

  @Column({ type: "date" })
  expiryDate!: string;

  @Column({ type: "enum", enum: CredentialStatus, default: CredentialStatus.ACTIVE })
  status!: CredentialStatus;

  @CreateDateColumn()
  createdAt!: Date;
}
