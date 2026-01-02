// routes/teacherRoutes.js
const express = require("express");
const {
  createAssignment,
  getAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  markSubmissionReviewed,
  getTeacherAnalytics,
} = require("../controllers/assignmentController");
const { authMiddleware, teacherOnly } = require("../middlewares/auth");

const router = express.Router();

router.post("/assignments", authMiddleware, teacherOnly, createAssignment);

router.get("/assignments", authMiddleware, teacherOnly, getAssignments);

router.get("/assignments/:id", authMiddleware, teacherOnly, getAssignmentById);

router.put("/assignments/:id", authMiddleware, teacherOnly, updateAssignment);

router.delete(
  "/assignments/:id",
  authMiddleware,
  teacherOnly,
  deleteAssignment
);

router.put(
  "/submissions/:submissionId/reviewed",
  authMiddleware,
  teacherOnly,
  markSubmissionReviewed
);

router.get("/analytics", authMiddleware, teacherOnly, getTeacherAnalytics);

module.exports = router;
