
const express = require("express");
const router = express.Router();

const {
  retrieveDocuments,
} = require("../controllers/retrieverController");

const authMiddleware = require("../middleware/authMiddleware");

// Retrieve relevant document content
router.post("/", authMiddleware, retrieveDocuments);

module.exports = router;
