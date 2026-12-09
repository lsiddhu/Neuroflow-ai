
const crypto = require("crypto");
const fs = require("fs/promises");
const Document = require("../models/Document");
const extractText = require("../services/textExtractionService");
const DocumentChunk= require("../models/DocumentChunk");
const ChunkText=require("../services/textChunkingService");
const generateEmbedding = require("../services/embeddingService");

const uploadDocument = async (req, res) => {
  let document;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a document to upload.",
      });
    }
    // Generate SHA-256 hash of uploaded file
    const fileBuffer = await fs.readFile(req.file.path);

    const fileHash = crypto
      .createHash("sha256")
      .update(fileBuffer)
      .digest("hex");

    // Check whether this user already uploaded the same file
    const existingDocument = await Document.findOne({
      user: req.user.id,
      fileHash,
    });

    if (existingDocument) {
      await fs.unlink(req.file.path);

      return res.status(409).json({
        success: false,
        message: "You have already uploaded this document.",
        existingDocumentId: existingDocument._id,
      });
    }

    document = await Document.create({
      user: req.user.id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      fileHash,
      status: "PROCESSING",
    });

    const extractedText = await extractText(
        req.file.path,
        req.file.mimetype
    );

    // Split extracted text into chunks
    const chunks = ChunkText(extractedText);

    // Generate embeddings in a single batch
    if (chunks.length > 0) {
      const embeddings = await generateEmbedding(chunks);

      const chunkDocuments = chunks.map((content, index) => ({
        document: document._id,
        user: req.user.id,
        content,
        chunkIndex: index,
        embedding: embeddings[index],
      }));

      await DocumentChunk.insertMany(chunkDocuments);
    }

    // Save extracted content and processing state before reporting success.
    document.extractedText = extractedText;
    document.status = "COMPLETED";
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);
    document.fileExpiresAt = expiryDate;
    await document.save();

    return res.status(201).json({
      success: true,
      message: "Document uploaded and processed successfully.",
      document: {
        id: document._id,
        originalName: document.originalName,
        status: document.status,
        fileExpiresAt: document.fileExpiresAt,
      },
    });

  } catch (error) {
    console.error("Document processing error:", error);

    if (document) {
      // Remove any partially saved chunks
      await DocumentChunk.deleteMany({
        document: document._id,
        user: req.user.id,
      });

      document.status = "FAILED";

      await document.save().catch((saveError) => {
        console.error("Failed to update document status:", saveError);
      });
    }

    return res.status(500).json({
      success: false,
      message: "Document upload or processing failed.",
    });
  }
};

const getUserDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      user: req.user.id,
    })
      .select("-extractedText -filePath")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    console.error("Fetch documents error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch documents.",
    });
  }
};
const getDocumentById = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).select("-filePath");

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    return res.status(200).json({
      success: true,
      document,
    });
  } catch (error) {
    console.error("Fetch document error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch document.",
    });
  }
};
const getDocumentChunks = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    const chunks = await DocumentChunk.find({
      document: document._id,
      user: req.user.id,
    }).sort({ chunkIndex: 1 });

    return res.status(200).json({
      success: true,
      count: chunks.length,
      chunks,
    });
  } catch (error) {
    console.error("Fetch document chunks error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch document chunks.",
    });
  }
};
const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    try {
      await fs.unlink(document.filePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    // Delete all chunks belonging to this document
    await DocumentChunk.deleteMany({
        document: document._id,
        user: req.user.id,
    });

    // Delete the document record
    await Document.deleteOne({
        _id: document._id,
        user: req.user.id,
    });

    return res.status(200).json({
      success: true,
      message: "Document deleted successfully.",
    });
  } catch (error) {
    console.error("Delete document error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete document.",
    });
  }
};

module.exports = {
  uploadDocument,
  getUserDocuments,
  getDocumentById,
  deleteDocument,
  getDocumentChunks,
};
