
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadDocument,
  getUserDocuments,
  getDocumentById,
  getDocumentChunks,
  deleteDocument,
} = require("../controllers/documentController");

// Upload a document
router.post("/upload", protect, upload.single("document"), uploadDocument);
// Get logged-in user's documents
router.get("/", protect, getUserDocuments);
// Get a specific document by ID
router.get("/:id", protect, getDocumentById);
// get document chunks by id
router.get("/:id/chunks",protect,getDocumentChunks);
// Delete a document
router.delete("/:id", protect, deleteDocument);


module.exports = router;
