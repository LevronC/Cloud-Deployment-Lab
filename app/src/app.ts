import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import healthRoutes from "./routes/health";
import statusRoutes from "./routes/status";
import taskRoutes from "./routes/tasks";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json());
  app.use(morgan("combined"));

  app.use(healthRoutes);
  app.use(statusRoutes);
  app.use(taskRoutes);

  return app;
}
