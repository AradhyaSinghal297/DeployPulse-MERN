const Release = require("../models/Release");
const simulateDeployment = require("../services/deploymentService");

// Execute deployment for a release
exports.deployRelease = async (req, res) => {
  try {
    // Find the release
    const release = await Release.findById(req.params.id);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: "Release not found"
      });
    }

    // Check deployment readiness
    const pendingTasks = release.checklist
      .filter((item) => !item.completed)
      .map((item) => item.task);

    if (
      release.status !== "Ready" ||
      release.readinessScore !== 100 ||
      pendingTasks.length > 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Deployment blocked. Complete all checklist items and mark the release as Ready.",
        readinessScore: release.readinessScore,
        pendingTasks
      });
    }

    // Run deployment simulation
    const deploymentResult = await simulateDeployment(
      release,
      {
        simulateFailure: req.body?.simulateFailure === true
      }
    );

    // Save deployment history
    release.deploymentHistory.push({
      status: deploymentResult.status,
      version: release.version,
      environment: release.environment,
      deployedAt: new Date(),
      durationSeconds: deploymentResult.durationSeconds,
      details: deploymentResult.details
    });

    // Update release status
    release.status =
      deploymentResult.status === "Successful"
        ? "Deployed"
        : "Failed";

    await release.save();

    return res.status(200).json({
      success: true,
      message:
        deploymentResult.status === "Successful"
          ? "Deployment completed successfully"
          : "Deployment failed",
      deployment: deploymentResult,
      data: release
    });

  } catch (error) {
    console.error("Deployment Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Deployment execution failed"
    });
  }
};