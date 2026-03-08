import { EntityManager, Repository } from "typeorm";
import { Provider } from "../entities/Provider";
import { AppDataSource } from "../data-source";
import { IProviderRepository } from "../interfaces/provider.repository.interface";
import { CreateProviderDto } from "../dtos/create-provider.dto";

export class ProviderRepository implements IProviderRepository {
  private repo: Repository<Provider>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(Provider)
      : AppDataSource.getRepository(Provider);
  }

  create(tenantId: string, data: CreateProviderDto): Provider {
    return this.repo.create({ ...data, tenantId });
  }

  async save(provider: Provider): Promise<Provider> {
    return this.repo.save(provider);
  }

  async findByTenantId(tenantId: string): Promise<Provider[]> {
    return this.repo.findBy({ tenantId });
  }

  async findPaginated(tenantId: string, page: number, limit: number): Promise<[Provider[], number]> {
    return this.repo.findAndCount({
      where: { tenantId },
      order: { createdAt: "DESC" },
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async findById(tenantId: string, id: string): Promise<Provider | null> {
    return this.repo.findOneBy({ tenantId, id });
  }
}
