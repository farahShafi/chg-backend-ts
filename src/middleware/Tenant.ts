import { Request, Response, NextFunction } from "express";

export interface TenantRequest extends Request {
    tenantId?: string
}

export const tenantMiddleware = (req: TenantRequest, res: Response, next: NextFunction) => {
    const tenantId = req.headers["x-tenant-id"]

    if (!tenantId || typeof tenantId !== "string") {
        return res.status(400).json({ message: "Tenant ID required" })
    }
    req.tenantId = tenantId
    next()
}