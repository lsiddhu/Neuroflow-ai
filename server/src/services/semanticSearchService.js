const DocumentChunk = require("../models/DocumentChunk");
const generateEmbedding = require("./embeddingService");
const cosineSimilarity = require("../utils/cosineSimilarity");

const semanticSearch = async (userId, query, limit = 5) => {
  if (!userId || !query || typeof query !== "string") {
    throw new Error("User ID and a valid search query are required.");
  }

  // Convert the user's question into an embedding
  const queryEmbedding = await generateEmbedding(query);

  // Get only this user's document chunks
  const chunks = await DocumentChunk.find({
    user: userId,
    embedding: { $exists: true, $ne: [] },
  }).populate("document", "originalName");

  // Calculate similarity for every chunk
  const results = chunks
    .map((chunk) => ({
      chunkId: chunk._id,
      documentId: chunk.document?._id,
      documentName: chunk.document?.originalName || "Unknown document",
      content: chunk.content,
      chunkIndex: chunk.chunkIndex,
      score: cosineSimilarity(queryEmbedding, chunk.embedding),
    }))
    .filter((result) => result.score >= 0.40)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return results;
};

module.exports = semanticSearch;