import { Router } from "express";

const router = Router();

router.get("/status", (_req, res) => {
  res.status(200).json({
    deployment: "running",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

export default router;
