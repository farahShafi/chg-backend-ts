import { Patient } from "../entities/Patient";
import { CreatePatientDto } from "../dtos/create-patient.dto";

export interface IPatientService {
  createPatient(tenantId: string, data: CreatePatientDto): Promise<Patient>;
  getPatients(tenantId: string): Promise<Patient[]>;
  getPatientById(tenantId: string, id: string): Promise<Patient>;
}
