import { AppDataSource } from "../data-source";
import { Patient } from "../entities/Patient";
import { CreatePatientDto } from "../dtos/create-patient.dto";
import { IPatientService } from "../interfaces/patient.service.interface";
import { PatientRepository } from "../repositories/patient.repository";
import { AuditLogRepository } from "../repositories/audit-log.repository";

class PatientService implements IPatientService {
  async getPatients(tenantId: string): Promise<Patient[]> {
    const patientRepo = new PatientRepository();
    return patientRepo.findByTenantId(tenantId);
  }

  async getPatientById(tenantId: string, id: string): Promise<Patient> {
    const patientRepo = new PatientRepository();
    const patient = await patientRepo.findById(tenantId, id);
    if (!patient) throw Object.assign(new Error("Patient not found"), { statusCode: 404 });
    return patient;
  }

  async createPatient(tenantId: string, data: CreatePatientDto): Promise<Patient> {
    return AppDataSource.transaction(async (manager) => {
      const patientRepo = new PatientRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const patient = patientRepo.create(tenantId, data);
      await patientRepo.save(patient);

      const audit = auditRepo.create(tenantId, patient.id, "patient", "created");
      await auditRepo.save(audit);

      return patient;
    });
  }
}

export const patientService: IPatientService = new PatientService();
