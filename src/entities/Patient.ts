import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
  Index,
} from "typeorm";

@Entity("patients")
@Unique(["tenantId", "email"])
export class Patient {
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

  @Column({ type: "date", nullable: true })
  dateOfBirth?: string;

  @CreateDateColumn()
  createdAt!: Date;
}
