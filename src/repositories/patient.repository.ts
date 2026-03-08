import { EntityManager, In, Repository } from "typeorm";
import { Patient } from "../entities/Patient";
import { AppDataSource } from "../data-source";
import { IPatientRepository } from "../interfaces/patient.repository.interface";
import { CreatePatientDto } from "../dtos/create-patient.dto";

export class PatientRepository implements IPatientRepository {
  private repo: Repository<Patient>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(Patient)
      : AppDataSource.getRepository(Patient);
  }

  create(tenantId: string, data: CreatePatientDto): Patient {
    return this.repo.create({ ...data, tenantId });
  }

  async save(patient: Patient): Promise<Patient> {
    return this.repo.save(patient);
  }

  async findByTenantId(tenantId: string): Promise<Patient[]> {
    return this.repo.findBy({ tenantId });
  }

  async findById(tenantId: string, id: string): Promise<Patient | null> {
    return this.repo.findOneBy({ tenantId, id });
  }

  async findByIds(tenantId: string, ids: string[]): Promise<Patient[]> {
    if (ids.length === 0) return [];
    return this.repo.findBy({ tenantId, id: In(ids) });
  }
}
