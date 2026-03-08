import { EntityManager, Repository } from "typeorm";
import { AuditLog } from "../entities/AuditLog";
import { AppDataSource } from "../data-source";
import { IAuditLogRepository } from "../interfaces/audit-log.repository.interface";

export class AuditLogRepository implements IAuditLogRepository {
  private repo: Repository<AuditLog>;

  constructor(manager?: EntityManager) {
    this.repo = manager
      ? manager.getRepository(AuditLog)
      : AppDataSource.getRepository(AuditLog);
  }

  create(tenantId: string, entityId: string, entity: string, action: string): AuditLog {
    return this.repo.create({ tenantId, entityId, entity, action });
  }

  async save(auditLog: AuditLog): Promise<AuditLog> {
    return this.repo.save(auditLog);
  }
}
