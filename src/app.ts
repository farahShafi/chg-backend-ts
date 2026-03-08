import express from "express";
import swaggerUi from "swagger-ui-express";
import providerRoutes from "./routes/provide.routes";
import credentialRoutes from "./routes/credential.routes";
import availabilityRoutes from "./routes/availability.routes";
import patientRoutes from "./routes/patient.routes";
import appointmentRoutes from "./routes/appointment.routes";
import { errorHandler } from "./middleware/errorHandler";
import { swaggerSpec } from "./swagger";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/v1/providers", providerRoutes);
app.use("/v1/providers/:providerId/credentials", credentialRoutes);
app.use("/v1/providers/:providerId/availability", availabilityRoutes);
app.use("/v1/patients", patientRoutes);
app.use("/v1/appointments", appointmentRoutes);

app.use(errorHandler);

export default app;
