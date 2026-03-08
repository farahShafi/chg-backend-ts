import { Router } from "express";
import { getPatientsHandler, getPatientByIdHandler, createPatientHandler } from "../controllers/patient.controller";
import { tenantMiddleware } from "../middleware/Tenant";

const router = Router();

router.get("/", tenantMiddleware, getPatientsHandler);
router.post("/", tenantMiddleware, createPatientHandler);
router.get("/:id", tenantMiddleware, getPatientByIdHandler);

export default router;
