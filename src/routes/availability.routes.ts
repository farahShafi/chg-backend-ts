import { Router } from "express";
import { getAvailabilityHandler, setAvailabilityHandler } from "../controllers/availability.controller";
import { tenantMiddleware } from "../middleware/Tenant";

const router = Router({ mergeParams: true });

router.get("/", tenantMiddleware, getAvailabilityHandler);
router.post("/", tenantMiddleware, setAvailabilityHandler);

export default router;
