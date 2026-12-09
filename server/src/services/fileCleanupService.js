const fs = require("fs/promises");
const Document = require("../models/Document");

const cleanupExpiredFiles = async () => {
  try {
    const now = new Date();

    const expiredDocuments = await Document.find({
      status: "COMPLETED",
      fileExpiresAt: { $lte: now },
    });

    for (const document of expiredDocuments) {
      try {
        await fs.unlink(document.filePath);

        console.log(
          `Expired file deleted: ${document.filename}`
        );
      } catch (error) {
        if (error.code === "ENOENT") {
          console.log(
            `File already missing: ${document.filename}`
          );
        } else {
          console.error(
            `Failed to delete ${document.filename}:`,
            error.message
          );
          continue;
        }
      }

      document.fileExpiresAt = null;
      document.filePath = "";
      await document.save();
    }

    console.log(
      `File cleanup completed. Checked ${expiredDocuments.length} expired documents.`
    );
  } catch (error) {
    console.error("File cleanup service error:", error);
  }
};

const startFileCleanup = () => {
  // Run once when the server starts
  cleanupExpiredFiles();

  // Run every hour
  setInterval(cleanupExpiredFiles, 60 * 60 * 1000);

  console.log("File cleanup service started.");
};

module.exports = {
  startFileCleanup,
  cleanupExpiredFiles,
};