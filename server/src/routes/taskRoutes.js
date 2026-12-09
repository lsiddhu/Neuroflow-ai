
const express = require("express");
const router = express.Router();

const { executeTask } = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");

// Execute an AI task
router.post("/", authMiddleware, executeTask);

module.exports = router;
