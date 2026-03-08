import { Router } from "express";
import {
  createProviderHandler,
  getProvidersHandler,
  getProviderByIdHandler,
  updateProviderStatusHandler,
  getProviderScheduleHandler,
} from "../controllers/provider.controller";
import { tenantMiddleware } from "../middleware/Tenant";

const router = Router();

router.get("/", tenantMiddleware, getProvidersHandler);
router.post("/", tenantMiddleware, createProviderHandler);
router.get("/:id", tenantMiddleware, getProviderByIdHandler);
router.patch("/:id/status", tenantMiddleware, updateProviderStatusHandler);
router.get("/:id/schedule", tenantMiddleware, getProviderScheduleHandler);

export default router;
