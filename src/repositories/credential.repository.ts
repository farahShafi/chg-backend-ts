import { EntityManager, Repository } from "typeorm";
import { Credential } from "../entities/Credential";
import { AppDataSource } from "../data-source";
import { ICredentialRepository } from "../interfaces/credential.repository.interface";
import { CreateCredentialDto } from "../dtos/create-credential.dto";

export class CredentialRepository implements ICredentialRepository {
  private repo: Repository<Credential>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(Credential)
      : AppDataSource.getRepository(Credential);
  }

  create(tenantId: string, providerId: string, data: CreateCredentialDto): Credential {
    return this.repo.create({ ...data, tenantId, providerId });
  }

  async save(credential: Credential): Promise<Credential> {
    return this.repo.save(credential);
  }

  async findByProvider(tenantId: string, providerId: string): Promise<Credential[]> {
    return this.repo.findBy({ tenantId, providerId });
  }

  async findById(tenantId: string, id: string): Promise<Credential | null> {
    return this.repo.findOneBy({ tenantId, id });
  }
}
