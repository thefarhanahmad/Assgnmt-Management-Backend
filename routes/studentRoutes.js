const express = require("express");
const {
  getPublishedAssignments,
  getAssignmentForStudent,
  submitAssignment,
  getMySubmissions,
} = require("../controllers/assignmentController");

const { authMiddleware, studentOnly } = require("../middlewares/auth");

const router = express.Router();

router.get(
  "/assignments",
  authMiddleware,
  studentOnly,
  getPublishedAssignments
);

router.get(
  "/assignments/:id",
  authMiddleware,
  studentOnly,
  getAssignmentForStudent
);

router.post(
  "/assignments/:id/submit",
  authMiddleware,
  studentOnly,
  submitAssignment
);

router.get("/submissions", authMiddleware, studentOnly, getMySubmissions);

module.exports = router;
