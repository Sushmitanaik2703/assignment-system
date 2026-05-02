const Assignment = require("../models/Assignment");

// CREATE Assignment
exports.createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create(req.body);
    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET All Assignments (FILTER + SORT + STATUS UPDATE)
exports.getAssignments = async (req, res) => {
  try {
    const { status, subject } = req.query;

    // dynamic filter
    let filter = {};
    if (status) filter.status = status;
    if (subject) filter.subject = subject;

    // fetch + sort by due date
    const assignments = await Assignment.find(filter).sort({ dueDate: 1 });

    // auto update status
    for (let a of assignments) {
      if (a.dueDate < new Date() && a.status !== "closed") {
        a.status = "closed";
        await a.save();
      }
    }

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Assignment
exports.getAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ msg: "Assignment not found" });
    }

    if (assignment.dueDate < new Date() && assignment.status !== "closed") {
      assignment.status = "closed";
      await assignment.save();
    }

    res.json(assignment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Assignment
exports.updateAssignment = async (req, res) => {
  try {
    const updated = await Assignment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Assignment not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Assignment
exports.deleteAssignment = async (req, res) => {
  try {
    const deleted = await Assignment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Assignment not found" });
    }

    res.json({ msg: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};