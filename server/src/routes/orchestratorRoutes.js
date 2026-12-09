
const express = require("express");
const router = express.Router();

const { executeWorkflow } = require("../controllers/orchestratorController");
const authMiddleware = require("../middleware/authMiddleware");

// Execute AI workflow
router.post("/", authMiddleware, executeWorkflow);

module.exports = router;
