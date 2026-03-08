import { AuditLog } from "../entities/AuditLog";

export interface IAuditLogRepository {
  create(tenantId: string, entityId: string, entity: string, action: string): AuditLog;
  save(auditLog: AuditLog): Promise<AuditLog>;
}
