import { Router } from "express";

const router = Router();

// Define your routes here
router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default router;