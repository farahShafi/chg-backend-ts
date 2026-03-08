import { Appointment, AppointmentStatus } from "../entities/Appointment";
import { CreateAppointmentDto } from "../dtos/create-appointment.dto";

export interface IAppointmentService {
  createAppointment(tenantId: string, data: CreateAppointmentDto): Promise<Appointment>;
  getAppointments(tenantId: string): Promise<Appointment[]>;
  getAppointmentById(tenantId: string, id: string): Promise<Appointment>;
  updateAppointmentStatus(tenantId: string, id: string, status: AppointmentStatus): Promise<Appointment>;
}
