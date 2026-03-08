import { Credential } from "../entities/Credential";
import { CreateCredentialDto } from "../dtos/create-credential.dto";

export interface ICredentialService {
  addCredential(tenantId: string, providerId: string, data: CreateCredentialDto): Promise<Credential>;
  getCredentials(tenantId: string, providerId: string): Promise<Credential[]>;
}
