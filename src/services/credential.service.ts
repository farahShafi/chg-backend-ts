import { AppDataSource } from "../data-source";
import { Credential } from "../entities/Credential";
import { CreateCredentialDto } from "../dtos/create-credential.dto";
import { ICredentialService } from "../interfaces/credential.service.interface";
import { CredentialRepository } from "../repositories/credential.repository";
import { ProviderRepository } from "../repositories/provider.repository";
import { AuditLogRepository } from "../repositories/audit-log.repository";

class CredentialService implements ICredentialService {
  async getCredentials(tenantId: string, providerId: string): Promise<Credential[]> {
    const credentialRepo = new CredentialRepository();
    return credentialRepo.findByProvider(tenantId, providerId);
  }

  async addCredential(tenantId: string, providerId: string, data: CreateCredentialDto): Promise<Credential> {
    return AppDataSource.transaction(async (manager) => {
      const providerRepo = new ProviderRepository(manager);
      const credentialRepo = new CredentialRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const provider = await providerRepo.findById(tenantId, providerId);
      if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });

      const credential = credentialRepo.create(tenantId, providerId, data);
      await credentialRepo.save(credential);

      const audit = auditRepo.create(tenantId, credential.id, "credential", "created");
      await auditRepo.save(audit);

      return credential;
    });
  }
}

export const credentialService: ICredentialService = new CredentialService();
