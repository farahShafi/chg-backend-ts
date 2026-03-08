import { ProviderType } from "../entities/Provider";

export interface CreateProviderDto {
  name: string;
  email: string;
  phone?: string;
  type: ProviderType;
  speciality: string;
  licenseNumber?: string;
}
