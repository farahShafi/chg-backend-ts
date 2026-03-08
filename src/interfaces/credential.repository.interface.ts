import { Credential } from "../entities/Credential";
import { CreateCredentialDto } from "../dtos/create-credential.dto";

export interface ICredentialRepository {
  create(tenantId: string, providerId: string, data: CreateCredentialDto): Credential;
  save(credential: Credential): Promise<Credential>;
  findByProvider(tenantId: string, providerId: string): Promise<Credential[]>;
  findById(tenantId: string, id: string): Promise<Credential | null>;
}
