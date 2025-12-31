import express from "express";
import {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// User routes
router.post("/:jobId", protect, applyToJob);
router.get("/my", protect, getMyApplications);

// Admin / recruiter route
router.get("/job/:jobId", protect, getApplicantsForJob);

export default router;
