import { Patient } from "../entities/Patient";
import { CreatePatientDto } from "../dtos/create-patient.dto";

export interface IPatientRepository {
  create(tenantId: string, data: CreatePatientDto): Patient;
  save(patient: Patient): Promise<Patient>;
  findByTenantId(tenantId: string): Promise<Patient[]>;
  findById(tenantId: string, id: string): Promise<Patient | null>;
  findByIds(tenantId: string, ids: string[]): Promise<Patient[]>;
}
