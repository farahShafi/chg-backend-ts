import { ProviderType, ProviderStatus } from "../entities/Provider";
import { AppointmentStatus } from "../entities/Appointment";

export interface ProviderScheduleDto {
  provider: {
    id: string;
    name: string;
    type: ProviderType;
    speciality: string;
    email: string;
    phone?: string;
    status: ProviderStatus;
  };
  startDate: string;
  endDate: string;
  appointments: Array<{
    id: string;
    scheduledAt: Date;
    durationMinutes: number;
    status: AppointmentStatus;
    notes?: string;
    patient: {
      id: string;
      name: string;
      email: string;
      phone?: string;
      dateOfBirth?: string;
    };
  }>;
}
