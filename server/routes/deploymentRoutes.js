const express = require("express");
const router = express.Router();

const {
  deployRelease
} = require("../controllers/deploymentController");

// Execute deployment for a specific release
router.post("/:id", deployRelease);

module.exports = router;
