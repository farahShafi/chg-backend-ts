import { Response, NextFunction } from "express";
import { TenantRequest } from "../middleware/Tenant";
import { CreatePatientDto } from "../dtos/create-patient.dto";
import { patientService } from "../services/patient.service";

export const getPatientsHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const patients = await patientService.getPatients(req.tenantId!);
    res.status(200).json(patients);
  } catch (e) {
    next(e);
  }
};

export const getPatientByIdHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const patient = await patientService.getPatientById(req.tenantId!, req.params.id as string);
    res.status(200).json(patient);
  } catch (e) {
    next(e);
  }
};

export const createPatientHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const dto: CreatePatientDto = req.body;
    const patient = await patientService.createPatient(req.tenantId!, dto);
    res.status(201).json(patient);
  } catch (e) {
    next(e);
  }
};
