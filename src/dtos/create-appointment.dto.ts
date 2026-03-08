export interface CreateAppointmentDto {
  providerId: string;
  patientId: string;
  scheduledAt: string;
  durationMinutes?: number;
  notes?: string;
}
