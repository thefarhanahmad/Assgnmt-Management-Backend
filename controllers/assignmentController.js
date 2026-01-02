const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

exports.createAssignment = async (req, res) => {
  const { title, description, dueDate } = req.body;

  if (!title || !description || !dueDate) {
    return res.status(400).json({
      success: false,
      message: "Title, description, and due date are required",
    });
  }

  try {
    const assignment = await Assignment.create({
      title,
      description,
      dueDate,
      status: "Draft",
      teacher: req.user.id,
    });

    return res.status(201).json({
      success: true,
      assignment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.getAssignments = async (req, res) => {
  const { status } = req.query;

  try {
    const query = { teacher: req.user.id };
    if (status && ["Draft", "Published", "Completed"].includes(status)) {
      query.status = status;
    }

    const assignments = await Assignment.find(query).sort({ createdAt: -1 });

    return res.json({
      success: true,
      assignments,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res
        .status(404)
        .json({ success: false, message: "Assignment not found" });
    }

    const submissions = await Submission.find({ assignment: assignment._id })
      .populate("student", "name email")
      .sort({ submittedAt: -1 });

    return res.json({
      success: true,
      assignment,
      submissions,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.updateAssignment = async (req, res) => {
  const { title, description, dueDate, status } = req.body;

  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res
        .status(404)
        .json({ success: false, message: "Assignment not found" });
    }

    if (assignment.status === "Draft") {
      if (title) assignment.title = title;
      if (description) assignment.description = description;
      if (dueDate) assignment.dueDate = dueDate;
    }

    if (status && ["Draft", "Published", "Completed"].includes(status)) {
      if (assignment.status === "Completed" && status !== "Completed") {
        return res.status(400).json({
          success: false,
          message: "Completed assignments cannot be reverted",
        });
      }
      assignment.status = status;
    }

    await assignment.save();

    return res.json({
      success: true,
      assignment,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res
        .status(404)
        .json({ success: false, message: "Assignment not found" });
    }

    if (assignment.status !== "Draft") {
      return res.status(400).json({
        success: false,
        message: "Only Draft assignments can be deleted",
      });
    }

    await assignment.remove();

    return res.json({
      success: true,
      message: "Assignment deleted",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.markSubmissionReviewed = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.submissionId);
    if (!submission) {
      return res
        .status(404)
        .json({ success: false, message: "Submission not found" });
    }

    submission.reviewed = true;
    await submission.save();

    return res.json({ success: true, submission });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.getTeacherAnalytics = async (req, res) => {
  try {
    const assignments = await Assignment.find({ teacher: req.user.id }).sort({
      createdAt: -1,
    });

    const analytics = await Promise.all(
      assignments.map(async (a) => {
        const submissionCount = await Submission.countDocuments({
          assignment: a._id,
        });

        return {
          assignmentId: a._id,
          title: a.title,
          status: a.status,
          dueDate: a.dueDate,
          submissionCount,
        };
      })
    );

    res.json({ success: true, analytics });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.getPublishedAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ status: "Published" })
      .populate("teacher", "name email")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      assignments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.getAssignmentForStudent = async (req, res) => {
  try {
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      status: "Published",
    }).populate("teacher", "name email");

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    const submission = await Submission.findOne({
      assignment: assignment._id,
      student: req.user.id,
    });

    return res.json({
      success: true,
      assignment,
      submission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.submitAssignment = async (req, res) => {
  const { answer } = req.body;

  if (!answer) {
    return res.status(400).json({
      success: false,
      message: "Answer is required",
    });
  }

  try {
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      status: "Published",
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found or not published",
      });
    }

    const existingSubmission = await Submission.findOne({
      assignment: assignment._id,
      student: req.user.id,
    });

    if (existingSubmission) {
      return res.status(400).json({
        success: false,
        message: "You have already submitted this assignment",
      });
    }

    const submission = await Submission.create({
      assignment: assignment._id,
      student: req.user.id,
      answer,
    });

    return res.status(201).json({
      success: true,
      submission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      student: req.user.id,
    })
      .populate("assignment", "title dueDate status")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      submissions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
