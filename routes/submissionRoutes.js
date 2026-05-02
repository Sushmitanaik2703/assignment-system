const express = require("express");
const router = express.Router();

// import full controller (important)
const submissionController = require("../controllers/submissionController");

// routes
router.post("/", submissionController.submitAssignment);
router.get("/:id", submissionController.getSubmissions);

module.exports = router;