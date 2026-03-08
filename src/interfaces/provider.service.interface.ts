import { Provider, ProviderStatus } from "../entities/Provider";
import { CreateProviderDto } from "../dtos/create-provider.dto";
import { PaginatedDto } from "../dtos/paginated.dto";
import { ProviderScheduleDto } from "../dtos/provider-schedule.dto";

export interface IProviderService {
  createProvider(tenantId: string, data: CreateProviderDto): Promise<Provider>;
  getProviders(tenantId: string): Promise<Provider[]>;
  getProvidersPaginated(tenantId: string, page: number, limit: number): Promise<PaginatedDto<Provider>>;
  getProviderById(tenantId: string, id: string): Promise<Provider>;
  updateProviderStatus(tenantId: string, id: string, status: ProviderStatus): Promise<Provider>;
  getProviderSchedule(tenantId: string, providerId: string, startDate: string, endDate: string): Promise<ProviderScheduleDto>;
}
