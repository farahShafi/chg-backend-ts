import { Response, NextFunction } from "express";
import { TenantRequest } from "../middleware/Tenant";
import { CreateAppointmentDto } from "../dtos/create-appointment.dto";
import { appointmentService } from "../services/appointment.service";
import { AppointmentStatus } from "../entities/Appointment";

export const getAppointmentsHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const appointments = await appointmentService.getAppointments(req.tenantId!);
    res.status(200).json(appointments);
  } catch (e) {
    next(e);
  }
};

export const getAppointmentByIdHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const appointment = await appointmentService.getAppointmentById(req.tenantId!, req.params.id as string);
    res.status(200).json(appointment);
  } catch (e) {
    next(e);
  }
};

export const createAppointmentHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const dto: CreateAppointmentDto = req.body;
    const appointment = await appointmentService.createAppointment(req.tenantId!, dto);
    res.status(201).json(appointment);
  } catch (e) {
    next(e);
  }
};

export const updateAppointmentStatusHandler = async (req: TenantRequest, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body as { status: AppointmentStatus };
    const appointment = await appointmentService.updateAppointmentStatus(req.tenantId!, req.params.id as string, status);
    res.status(200).json(appointment);
  } catch (e) {
    next(e);
  }
};
