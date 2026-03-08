import { CredentialType } from "../entities/Credential";

export interface CreateCredentialDto {
  credentialType: CredentialType;
  issuingAuthority: string;
  licenseNumber: string;
  issueDate: string;
  expiryDate: string;
}
