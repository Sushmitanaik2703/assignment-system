const Submission = require("../models/Submission");
const Assignment = require("../models/Assignment");

// SUBMIT Assignment
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, studentName, content } = req.body;

    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ msg: "Assignment not found" });
    }

    // deadline check
    if (assignment.dueDate < new Date()) {
      return res.status(400).json({ msg: "Deadline passed" });
    }

    // prevent duplicate submission
    const existing = await Submission.findOne({ assignmentId, studentName });
    if (existing) {
      return res.status(400).json({ msg: "Already submitted" });
    }

    const submission = await Submission.create({
      assignmentId,
      studentName,
      content
    });

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET submissions
exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      assignmentId: req.params.id
    });

    res.json({
      total: submissions.length,
      submissions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};