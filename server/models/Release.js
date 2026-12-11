
const mongoose = require("mongoose");

// Deployment History Schema
const deploymentHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["Successful", "Failed"],
      required: true
    },

    version: {
      type: String,
      required: true
    },

    environment: {
      type: String,
      enum: ["Development", "Staging", "Production"],
      required: true
    },

    deployedAt: {
      type: Date,
      default: Date.now
    },

    durationSeconds: {
      type: Number,
      default: 0,
      min: 0
    },

    details: {
      type: String,
      default: ""
    }
  },
  {
    _id: true
  }
);

// Main Release Schema
const releaseSchema = new mongoose.Schema(
  {
    applicationName: {
      type: String,
      required: true,
      trim: true
    },

    version: {
      type: String,
      required: true
    },

    environment: {
      type: String,
      enum: ["Development", "Staging", "Production"],
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Draft", "Ready", "Deployed", "Failed"],
      default: "Draft"
    },

    checklist: [
      {
        task: {
          type: String,
          required: true
        },

        completed: {
          type: Boolean,
          default: false
        }
      }
    ],

    readinessScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    // Deployment History
    deploymentHistory: {
      type: [deploymentHistorySchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Release", releaseSchema);
