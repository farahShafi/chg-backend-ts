import { Response, NextFunction } from "express";
import { TenantRequest } from "../middleware/Tenant";
import { CreateAvailabilityDto } from "../dtos/create-availability.dto";
import { availabilityService } from "../services/availability.service";

export const getAvailabilityHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const availability = await availabilityService.getAvailability(req.tenantId!, req.params.providerId as string);
    res.status(200).json(availability);
  } catch (e) {
    next(e);
  }
};

export const setAvailabilityHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const dto: CreateAvailabilityDto = req.body;
    const availability = await availabilityService.setAvailability(req.tenantId!, req.params.providerId as string, dto);
    res.status(201).json(availability);
  } catch (e) {
    next(e);
  }
};
