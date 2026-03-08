import { EntityManager, Repository } from "typeorm";
import { Availability } from "../entities/Availability";
import { AppDataSource } from "../data-source";
import { IAvailabilityRepository } from "../interfaces/availability.repository.interface";
import { CreateAvailabilityDto } from "../dtos/create-availability.dto";

export class AvailabilityRepository implements IAvailabilityRepository {
  private repo: Repository<Availability>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(Availability)
      : AppDataSource.getRepository(Availability);
  }

  create(tenantId: string, providerId: string, data: CreateAvailabilityDto): Availability {
    return this.repo.create({ ...data, tenantId, providerId, isAvailable: data.isAvailable ?? true });
  }

  async save(availability: Availability): Promise<Availability> {
    return this.repo.save(availability);
  }

  async findByProvider(tenantId: string, providerId: string): Promise<Availability[]> {
    return this.repo.find({
      where: { tenantId, providerId },
      order: { dayOfWeek: "ASC", startTime: "ASC" },
    });
  }
}
