const express = require("express");
const router = express.Router();

const {
  createAssignment,
  getAssignments,
  getAssignment,
  updateAssignment,
  deleteAssignment
} = require("../controllers/assignmentController");

// CREATE assignment
router.post("/", createAssignment);

// GET all assignments
router.get("/", getAssignments);

// GET single assignment
router.get("/:id", getAssignment);

// UPDATE assignment
router.put("/:id", updateAssignment);

// DELETE assignment
router.delete("/:id", deleteAssignment);

module.exports = router;