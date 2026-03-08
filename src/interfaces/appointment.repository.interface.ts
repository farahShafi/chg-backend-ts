import { Appointment, AppointmentStatus } from "../entities/Appointment";
import { CreateAppointmentDto } from "../dtos/create-appointment.dto";

export interface IAppointmentRepository {
  create(tenantId: string, data: CreateAppointmentDto): Appointment;
  save(appointment: Appointment): Promise<Appointment>;
  findByTenantId(tenantId: string): Promise<Appointment[]>;
  findById(tenantId: string, id: string): Promise<Appointment | null>;
  findByProvider(tenantId: string, providerId: string): Promise<Appointment[]>;
  findByPatient(tenantId: string, patientId: string): Promise<Appointment[]>;
  findByProviderInRange(tenantId: string, providerId: string, start: Date, end: Date): Promise<Appointment[]>;
}
