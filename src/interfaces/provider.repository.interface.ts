import { Provider } from "../entities/Provider";
import { CreateProviderDto } from "../dtos/create-provider.dto";

export interface IProviderRepository {
  create(tenantId: string, data: CreateProviderDto): Provider;
  save(provider: Provider): Promise<Provider>;
  findByTenantId(tenantId: string): Promise<Provider[]>;
  findPaginated(tenantId: string, page: number, limit: number): Promise<[Provider[], number]>;
  findById(tenantId: string, id: string): Promise<Provider | null>;
}
