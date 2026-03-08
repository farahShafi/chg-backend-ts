import { AppDataSource } from "../data-source";
import { Provider, ProviderStatus } from "../entities/Provider";
import { CreateProviderDto } from "../dtos/create-provider.dto";
import { PaginatedDto } from "../dtos/paginated.dto";
import { ProviderScheduleDto } from "../dtos/provider-schedule.dto";
import { IProviderService } from "../interfaces/provider.service.interface";
import { ProviderRepository } from "../repositories/provider.repository";
import { AppointmentRepository } from "../repositories/appointment.repository";
import { PatientRepository } from "../repositories/patient.repository";
import { AuditLogRepository } from "../repositories/audit-log.repository";

class ProviderService implements IProviderService {
  async getProviders(tenantId: string): Promise<Provider[]> {
    const providerRepo = new ProviderRepository();
    return providerRepo.findByTenantId(tenantId);
  }

  async getProvidersPaginated(tenantId: string, page: number, limit: number): Promise<PaginatedDto<Provider>> {
    const providerRepo = new ProviderRepository();
    const [data, total] = await providerRepo.findPaginated(tenantId, page, limit);
    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getProviderById(tenantId: string, id: string): Promise<Provider> {
    const providerRepo = new ProviderRepository();
    const provider = await providerRepo.findById(tenantId, id);
    if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });
    return provider;
  }

  async createProvider(tenantId: string, data: CreateProviderDto): Promise<Provider> {
    return AppDataSource.transaction(async (manager) => {
      const providerRepo = new ProviderRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const provider = providerRepo.create(tenantId, data);
      await providerRepo.save(provider);

      const audit = auditRepo.create(tenantId, provider.id, "provider", "created");
      await auditRepo.save(audit);

      return provider;
    });
  }

  async getProviderSchedule(tenantId: string, providerId: string, startDate: string, endDate: string): Promise<ProviderScheduleDto> {
    const providerRepo     = new ProviderRepository();
    const appointmentRepo  = new AppointmentRepository();
    const patientRepo      = new PatientRepository();

    const provider = await providerRepo.findById(tenantId, providerId);
    if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });

    const start = new Date(startDate);
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setUTCHours(23, 59, 59, 999);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw Object.assign(new Error("Invalid date format. Use YYYY-MM-DD"), { statusCode: 400 });
    }
    if (start > end) {
      throw Object.assign(new Error("startDate must be before endDate"), { statusCode: 400 });
    }

    const appointments = await appointmentRepo.findByProviderInRange(tenantId, providerId, start, end);

    const patientIds = [...new Set(appointments.map((a) => a.patientId))];
    const patients = await patientRepo.findByIds(tenantId, patientIds);
    const patientMap = new Map(patients.map((p) => [p.id, p]));

    return {
      provider: {
        id: provider.id,
        name: provider.name,
        type: provider.type,
        speciality: provider.speciality,
        email: provider.email,
        phone: provider.phone,
        status: provider.status,
      },
      startDate,
      endDate,
      appointments: appointments.map((a) => {
        const patient = patientMap.get(a.patientId)!;
        return {
          id: a.id,
          scheduledAt: a.scheduledAt,
          durationMinutes: a.durationMinutes,
          status: a.status,
          notes: a.notes,
          patient: {
            id: patient.id,
            name: patient.name,
            email: patient.email,
            phone: patient.phone,
            dateOfBirth: patient.dateOfBirth,
          },
        };
      }),
    };
  }

  async updateProviderStatus(tenantId: string, id: string, status: ProviderStatus): Promise<Provider> {
    return AppDataSource.transaction(async (manager) => {
      const providerRepo = new ProviderRepository(manager);
      const auditRepo = new AuditLogRepository(manager);

      const provider = await providerRepo.findById(tenantId, id);
      if (!provider) throw Object.assign(new Error("Provider not found"), { statusCode: 404 });

      provider.status = status;
      await providerRepo.save(provider);

      const audit = auditRepo.create(tenantId, provider.id, "provider", `status_updated:${status}`);
      await auditRepo.save(audit);

      return provider;
    });
  }
}

export const providerService: IProviderService = new ProviderService();
