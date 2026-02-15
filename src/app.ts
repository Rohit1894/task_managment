import express from "express";
import authRoutes from "./auth/auth.routes";
import { errorHandler } from "./middlewares/error.middlewares";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(errorHandler);

export default app;
