
const express = require("express");
const router = express.Router();

const { createPlan } = require("../controllers/plannerController");
const authMiddleware = require("../middleware/authMiddleware");

// Generate an execution plan
router.post("/", authMiddleware, createPlan);

module.exports = router;
