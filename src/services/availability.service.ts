import { AppDataSource } from "../data-source";
import { Availability } from "../entities/Availability";
import { CreateAvailabilityDto } from "../dtos/create-availability.dto";
import { IAvailabilityService } from "../interfaces/availability.service.interface";
import { AvailabilityRepository } from "../repositories/availability.repository";
import { ProviderRepository } from "../repositories/provider.repository";
import { AuditLogRepository } from "../repositories/audit-log.repository";

class AvailabilityService implements IAvailabilityService {
  async getAvailability(tenantId: string, providerId: string): Promise<Availability[]> {
    const availabilityRepo = new AvailabilityRepository();
    return availabilityRepo.findByProvider(tenantId, providerId);
  }

  async setAvailability(tenantId: string, providerId: string, data: CreateAvailabilityDto): Promise<Availability> {
    return AppDataSource.transaction(async (manager) => {
      const providerRepo = new ProviderRepository(manager);
      const availabilityRepo = new AvailabilityRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const provider = await providerRepo.findById(tenantId, providerId);
      if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });

      if (data.dayOfWeek < 0 || data.dayOfWeek > 6) {
        throw Object.assign(new Error("dayOfWeek must be between 0 (Sunday) and 6 (Saturday)"), { statusCode: 400 });
      }

      const availability = availabilityRepo.create(tenantId, providerId, data);
      await availabilityRepo.save(availability);

      const audit = auditRepo.create(tenantId, availability.id, "availability", "created");
      await auditRepo.save(audit);

      return availability;
    });
  }
}

export const availabilityService: IAvailabilityService = new AvailabilityService();
