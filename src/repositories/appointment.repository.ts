import { EntityManager, Repository } from "typeorm";
import { Appointment } from "../entities/Appointment";
import { AppDataSource } from "../data-source";
import { IAppointmentRepository } from "../interfaces/appointment.repository.interface";
import { CreateAppointmentDto } from "../dtos/create-appointment.dto";

export class AppointmentRepository implements IAppointmentRepository {
  private repo: Repository<Appointment>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(Appointment)
      : AppDataSource.getRepository(Appointment);
  }

  create(tenantId: string, data: CreateAppointmentDto): Appointment {
    return this.repo.create({
      tenantId,
      providerId: data.providerId,
      patientId: data.patientId,
      scheduledAt: new Date(data.scheduledAt),
      durationMinutes: data.durationMinutes ?? 30,
      notes: data.notes,
    });
  }

  async save(appointment: Appointment): Promise<Appointment> {
    return this.repo.save(appointment);
  }

  async findByTenantId(tenantId: string): Promise<Appointment[]> {
    return this.repo.find({
      where: { tenantId },
      order: { scheduledAt: "ASC" },
    });
  }

  async findById(tenantId: string, id: string): Promise<Appointment | null> {
    return this.repo.findOneBy({ tenantId, id });
  }

  async findByProvider(tenantId: string, providerId: string): Promise<Appointment[]> {
    return this.repo.find({
      where: { tenantId, providerId },
      order: { scheduledAt: "ASC" },
    });
  }

  async findByPatient(tenantId: string, patientId: string): Promise<Appointment[]> {
    return this.repo.find({
      where: { tenantId, patientId },
      order: { scheduledAt: "ASC" },
    });
  }

  async findByProviderInRange(tenantId: string, providerId: string, start: Date, end: Date): Promise<Appointment[]> {
    return this.repo
      .createQueryBuilder("a")
      .where("a.tenantId = :tenantId", { tenantId })
      .andWhere("a.providerId = :providerId", { providerId })
      .andWhere("a.scheduledAt >= :start", { start })
      .andWhere("a.scheduledAt <= :end", { end })
      .orderBy("a.scheduledAt", "ASC")
      .getMany();
  }
}
