
const Release = require("../models/Release");

// Calculate deployment readiness
const calculateReadiness = (checklist = []) => {
  if (!checklist.length) {
    return 0;
  }

  const completedTasks = checklist.filter(
    (item) => item.completed
  ).length;

  return Math.round(
    (completedTasks / checklist.length) * 100
  );
};

// Find incomplete checklist tasks
const getPendingTasks = (checklist = []) => {
  return checklist
    .filter((item) => !item.completed)
    .map((item) => item.task);
};

// Create a new release
exports.createRelease = async (req, res) => {
  try {
    const checklist = req.body.checklist || [];

    const readinessScore = calculateReadiness(checklist);

    const pendingTasks = getPendingTasks(checklist);

    const requestedStatus = req.body.status || "Draft";

    // Validate deployment readiness
    if (
      ["Ready", "Deployed"].includes(requestedStatus) &&
      pendingTasks.length > 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Release cannot be marked Ready or Deployed. Complete all checklist items first.",
        readinessScore,
        pendingTasks
      });
    }

    const release = await Release.create({
      ...req.body,
      readinessScore
    });

    res.status(201).json({
      success: true,
      message: "Release created successfully",
      data: release
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all releases
exports.getReleases = async (req, res) => {
  try {
    const releases = await Release.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: releases.length,
      data: releases
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get a single release
exports.getReleaseById = async (req, res) => {
  try {
    const release = await Release.findById(req.params.id);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: "Release not found"
      });
    }

    res.status(200).json({
      success: true,
      data: release
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update a release
exports.updateRelease = async (req, res) => {
  try {
    const release = await Release.findById(req.params.id);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: "Release not found"
      });
    }

    // Update release fields
    Object.assign(release, req.body);

    // Recalculate readiness using the latest checklist
    const readinessScore = calculateReadiness(release.checklist);

    release.readinessScore = readinessScore;

    const pendingTasks = getPendingTasks(release.checklist);

    // Prevent unsafe deployment
    if (
      ["Ready", "Deployed"].includes(release.status) &&
      pendingTasks.length > 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Release cannot be marked Ready or Deployed. Complete all checklist items first.",
        readinessScore,
        pendingTasks
      });
    }

    await release.save();

    res.status(200).json({
      success: true,
      message: "Release updated successfully",
      data: release
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete a release
exports.deleteRelease = async (req, res) => {
  try {
    const release = await Release.findByIdAndDelete(
      req.params.id
    );

    if (!release) {
      return res.status(404).json({
        success: false,
        message: "Release not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Release deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
