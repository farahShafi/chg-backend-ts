import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity("availability")
export class Availability {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  @Index()
  tenantId!: string;

  @Column("uuid")
  @Index()
  providerId!: string;

  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  @Column({ type: "int" })
  dayOfWeek!: number;

  @Column({ type: "time" })
  startTime!: string;

  @Column({ type: "time" })
  endTime!: string;

  @Column({ default: true })
  isAvailable!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}
