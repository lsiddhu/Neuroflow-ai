const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { searchDocuments } = require("../controllers/searchController");

// Search documents using semantic similarity
router.post("/", protect, searchDocuments);

module.exports = router;