import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
  Index,
} from "typeorm";

@Entity("audit_logs")
export class AuditLog {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column("uuid")
    @Index()
    tenantId!: string

    @Column()
    entity!: string

    @Column("uuid")
    entityId!: string

    @Column()
    action!: string

    @CreateDateColumn()
    craetedAt!: Date

}