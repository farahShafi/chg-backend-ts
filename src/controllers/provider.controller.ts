import { Response, NextFunction } from "express";
import { TenantRequest } from "../middleware/Tenant";
import { CreateProviderDto } from "../dtos/create-provider.dto";
import { providerService } from "../services/provider.service";
import { ProviderStatus } from "../entities/Provider";

export const getProvidersHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page  as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 10));
    const result = await providerService.getProvidersPaginated(req.tenantId!, page, limit);
    res.status(200).json(result);
  } catch (e) {
    next(e);
  }
};

export const getProviderByIdHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const provider = await providerService.getProviderById(req.tenantId!, req.params.id as string);
    res.status(200).json(provider);
  } catch (e) {
    next(e);
  }
};

export const createProviderHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const dto: CreateProviderDto = req.body;
    const provider = await providerService.createProvider(req.tenantId!, dto);
    res.status(201).json(provider);
  } catch (e) {
    next(e);
  }
};

export const getProviderScheduleHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const { startDate, endDate } = req.query as { startDate?: string; endDate?: string };
    if (!startDate || !endDate) {
      res.status(400).json({ message: "startDate and endDate query params are required (YYYY-MM-DD)" });
      return;
    }
    const schedule = await providerService.getProviderSchedule(req.tenantId!, req.params.id as string, startDate, endDate);
    res.status(200).json(schedule);
  } catch (e) {
    next(e);
  }
};

export const updateProviderStatusHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body as { status: ProviderStatus };
    const provider = await providerService.updateProviderStatus(req.tenantId!, req.params.id as string, status);
    res.status(200).json(provider);
  } catch (e) {
    next(e);
  }
};
