
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    applicationName: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true
    },

    status: {
      type: String,
      enum: ["Open", "Investigating", "Resolved"],
      default: "Open"
    },

    assignedTo: {
      type: String,
      default: "Unassigned"
    },

    resolution: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Incident", incidentSchema);
