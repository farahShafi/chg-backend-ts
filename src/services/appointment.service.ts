import { AppDataSource } from "../data-source";
import { Appointment, AppointmentStatus } from "../entities/Appointment";
import { CreateAppointmentDto } from "../dtos/create-appointment.dto";
import { IAppointmentService } from "../interfaces/appointment.service.interface";
import { AppointmentRepository } from "../repositories/appointment.repository";
import { ProviderRepository } from "../repositories/provider.repository";
import { PatientRepository } from "../repositories/patient.repository";
import { AuditLogRepository } from "../repositories/audit-log.repository";

class AppointmentService implements IAppointmentService {
  async getAppointments(tenantId: string): Promise<Appointment[]> {
    const appointmentRepo = new AppointmentRepository();
    return appointmentRepo.findByTenantId(tenantId);
  }

  async getAppointmentById(tenantId: string, id: string): Promise<Appointment> {
    const appointmentRepo = new AppointmentRepository();
    const appointment = await appointmentRepo.findById(tenantId, id);
    if (!appointment) throw Object.assign(new Error("Appointment not found"), { statusCode: 404 });
    return appointment;
  }

  async createAppointment(tenantId: string, data: CreateAppointmentDto): Promise<Appointment> {
    return AppDataSource.transaction(async (manager) => {
      const providerRepo = new ProviderRepository(manager);
      const patientRepo = new PatientRepository(manager);
      const appointmentRepo = new AppointmentRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const provider = await providerRepo.findById(tenantId, data.providerId);
      if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });

      const patient = await patientRepo.findById(tenantId, data.patientId);
      if (!patient) throw Object.assign(new Error("Patient not found"), { statusCode: 404 });

      const appointment = appointmentRepo.create(tenantId, data);
      await appointmentRepo.save(appointment);

      const audit = auditRepo.create(tenantId, appointment.id, "appointment", "created");
      await auditRepo.save(audit);

      return appointment;
    });
  }

  async updateAppointmentStatus(tenantId: string, id: string, status: AppointmentStatus): Promise<Appointment> {
    return AppDataSource.transaction(async (manager) => {
      const appointmentRepo = new AppointmentRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const appointment = await appointmentRepo.findById(tenantId, id);
      if (!appointment) throw Object.assign(new Error("Appointment not found"), { statusCode: 404 });

      appointment.status = status;
      await appointmentRepo.save(appointment);

      const audit = auditRepo.create(tenantId, appointment.id, "appointment", `status_updated:${status}`);
      await auditRepo.save(audit);

      return appointment;
    });
  }
}

export const appointmentService: IAppointmentService = new AppointmentService();
