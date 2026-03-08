import { Availability } from "../entities/Availability";
import { CreateAvailabilityDto } from "../dtos/create-availability.dto";

export interface IAvailabilityRepository {
  create(tenantId: string, providerId: string, data: CreateAvailabilityDto): Availability;
  save(availability: Availability): Promise<Availability>;
  findByProvider(tenantId: string, providerId: string): Promise<Availability[]>;
}
