import { Router } from "express";
import {
  getAppointmentsHandler,
  getAppointmentByIdHandler,
  createAppointmentHandler,
  updateAppointmentStatusHandler,
} from "../controllers/appointment.controller";
import { tenantMiddleware } from "../middleware/Tenant";

const router = Router();

router.get("/", tenantMiddleware, getAppointmentsHandler);
router.post("/", tenantMiddleware, createAppointmentHandler);
router.get("/:id", tenantMiddleware, getAppointmentByIdHandler);
router.patch("/:id/status", tenantMiddleware, updateAppointmentStatusHandler);

export default router;
