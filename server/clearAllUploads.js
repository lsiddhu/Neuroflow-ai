
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["1.1.1.1"]);

const fs = require("fs/promises");
const path = require("path");
const mongoose = require("mongoose");

const Document = require("./src/models/Document");
const DocumentChunk = require("./src/models/DocumentChunk");

const uploadDir = path.join(__dirname, "uploads");

const clearAllUploads = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB connected");

    const files = await fs.readdir(uploadDir);

    const documents = await Document.find({
      filename: { $in: files },
    }).select("_id filename");

    const documentIds = documents.map((doc) => doc._id);

    if (documents.length !== 7 || files.length !== 7) {
      throw new Error("Expected exactly 7 files and 7 matching documents. Aborting.");
    }

    const chunkCount = await DocumentChunk.countDocuments({
      document: { $in: documentIds },
    });

    console.log("Documents:", documents.length);
    console.log("Chunks:", chunkCount);
    console.log("Files:", files.length);

    // Delete associated chunks and embeddings
    await DocumentChunk.deleteMany({
      document: { $in: documentIds },
    });

    // Delete matching document records
    await Document.deleteMany({
      _id: { $in: documentIds },
    });

    // Delete original uploaded files
    for (const file of files) {
      await fs.unlink(path.join(uploadDir, file));
    }

    console.log("\nAll 7 uploads permanently deleted.");
    console.log("Associated chunks and embeddings deleted.");
    console.log("User accounts and unrelated data preserved.");

  } catch (error) {
    console.error("Cleanup failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

clearAllUploads();
