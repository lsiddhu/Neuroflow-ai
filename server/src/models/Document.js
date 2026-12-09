
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    filename: {
      type: String,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },
    fileHash: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["UPLOADED", "PROCESSING", "COMPLETED", "FAILED"],
      default: "UPLOADED",
    },

    extractedText: {
      type: String,
      default: "",
    },
    fileExpiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);
documentSchema.index(
  { user: 1, fileHash: 1 },
  {
    unique: true,
    partialFilterExpression: {
      fileHash: { $type: "string" },
    },
  }
);
const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
    
