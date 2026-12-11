
const express = require("express");
const router = express.Router();

const {
  createRelease,
  getReleases,
  getReleaseById,
  updateRelease,
  deleteRelease
} = require("../controllers/releaseController");

router.post("/", createRelease);
router.get("/", getReleases);
router.get("/:id", getReleaseById);
router.put("/:id", updateRelease);
router.delete("/:id", deleteRelease);

module.exports = router;
