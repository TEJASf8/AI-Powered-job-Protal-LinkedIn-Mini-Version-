import express from "express";
import {
  createJob,
  getAllJobs,
  getJobById,
  deleteJob,
} from "../controllers/jobController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Protected routes
router.post("/", protect, createJob);
router.delete("/:id", protect, deleteJob);

export default router;
