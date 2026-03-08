import { Availability } from "../entities/Availability";
import { CreateAvailabilityDto } from "../dtos/create-availability.dto";

export interface IAvailabilityService {
  setAvailability(tenantId: string, providerId: string, data: CreateAvailabilityDto): Promise<Availability>;
  getAvailability(tenantId: string, providerId: string): Promise<Availability[]>;
}
