import express from "express";
import authRoutes from "./auth/auth.routes";
import { errorHandler } from "./middlewares/error.middlewares";
import taskRoutes from "./modules/task/task.routes";


const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(errorHandler);


app.use("/api/tasks", taskRoutes);


export default app;
