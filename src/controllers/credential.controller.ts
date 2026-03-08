import { Response, NextFunction } from "express";
import { TenantRequest } from "../middleware/Tenant";
import { CreateCredentialDto } from "../dtos/create-credential.dto";
import { credentialService } from "../services/credential.service";

export const getCredentialsHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const credentials = await credentialService.getCredentials(req.tenantId!, req.params.providerId);
    res.status(200).json(credentials);
  } catch (e) {
    next(e);
  }
};

export const addCredentialHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const dto: CreateCredentialDto = req.body;
    const credential = await credentialService.addCredential(req.tenantId!, req.params.providerId, dto);
    res.status(201).json(credential);
  } catch (e) {
    next(e);
  }
};
