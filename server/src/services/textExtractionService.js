
const fs = require("fs/promises");
const path = require("path");
const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");

const extractText = async (filePath, mimeType) => {
  const extension = path.extname(filePath).toLowerCase();

  try {
    // Extract PDF text
    if (extension === ".pdf") {
      const buffer = await fs.readFile(filePath);

      const parser = new PDFParse({
        data: buffer,
      });

      try {
        const result = await parser.getText();
        return result.text;
      } finally {
        await parser.destroy();
      }
    }

    // Extract DOCX text
    if (extension === ".docx") {
      const result = await mammoth.extractRawText({
        path: filePath,
      });

      return result.value;
    }

    // Extract TXT and Markdown text
    if (
      extension === ".txt" ||
      extension === ".md"
    ) {
      return await fs.readFile(filePath, "utf-8");
    }

    // Extract CSV text
    if (extension === ".csv") {
      return await fs.readFile(filePath, "utf-8");
    }

    throw new Error(`Unsupported extraction format: ${mimeType}`);
  } catch (error) {
    console.error("Text extraction error:", error.message);
    throw error;
  }
};

module.exports = extractText;
