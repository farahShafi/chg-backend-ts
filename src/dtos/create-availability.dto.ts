export interface CreateAvailabilityDto {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable?: boolean;
}
