import { Router } from "express";
import { getCredentialsHandler, addCredentialHandler } from "../controllers/credential.controller";
import { tenantMiddleware } from "../middleware/Tenant";

const router = Router({ mergeParams: true });

router.get("/", tenantMiddleware, getCredentialsHandler);
router.post("/", tenantMiddleware, addCredentialHandler);

export default router;
