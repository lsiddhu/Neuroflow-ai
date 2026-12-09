
const chunkText = (text, chunkSize = 1000, overlap = 200) => {
  if (!text || typeof text !== "string") {
    return [];
  }

  if (
    chunkSize <= 0 ||
    overlap < 0 ||
    overlap >= chunkSize
  ) {
    throw new Error("Invalid chunk size or overlap.");
  }

  const cleanText = text.replace(/\s+/g, " ").trim();

  if (!cleanText) {
    return [];
  }

  const chunks = [];
  let start = 0;

  while (start < cleanText.length) {
    let end = Math.min(start + chunkSize, cleanText.length);

    if (end < cleanText.length) {
      // Prefer sentence boundaries.
      const sentenceEnd = Math.max(
        cleanText.lastIndexOf(". ", end),
        cleanText.lastIndexOf("? ", end),
        cleanText.lastIndexOf("! ", end)
      );

      if (sentenceEnd > start + chunkSize * 0.5) {
        end = sentenceEnd + 1;
      } else {
        // Otherwise, split at the nearest previous word boundary.
        const lastSpace = cleanText.lastIndexOf(" ", end);

        if (lastSpace > start) {
          end = lastSpace;
        }
      }
    }

    const chunk = cleanText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= cleanText.length) {
      break;
    }

    // Calculate overlap and move to a word boundary.
    let nextStart = Math.max(0, end - overlap);
    const nextSpace = cleanText.indexOf(" ", nextStart);

    if (nextSpace !== -1 && nextSpace < end) {
      nextStart = nextSpace + 1;
    }

    start = nextStart;
  }

  return chunks;
};

module.exports = chunkText;
