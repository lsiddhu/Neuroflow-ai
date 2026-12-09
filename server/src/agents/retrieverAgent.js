
const semanticSearch = require("../services/semanticSearchService");

const retrieverAgent = async (userId, query, limit = 5) => {
  try {
    // Validate user ID
    if (!userId) {
      throw new Error("User ID is required for document retrieval.");
    }

    // Validate query
    if (!query || typeof query !== "string" || !query.trim()) {
      throw new Error("A valid retrieval query is required.");
    }

    // Validate result limit
    const searchLimit = Math.min(
      Math.max(Number(limit) || 5, 1),
      20
    );

    // Retrieve relevant document chunks
    const results = await semanticSearch(
      userId,
      query.trim(),
      searchLimit
    );

    // Handle empty search results
    if (!results || results.length === 0) {
      return {
        success: true,
        message: "No relevant document content found.",
        query: query.trim(),
        count: 0,
        documents: [],
      };
    }

    // Structure retrieved information
    const documents = results.map((item) => ({
      chunkId: item.chunkId,
      documentId: item.documentId,
      documentName: item.documentName,
      content: item.content,
      chunkIndex: item.chunkIndex,
      score: item.score,
    }));

    return {
      success: true,
      message: "Document retrieval completed successfully.",
      query: query.trim(),
      count: documents.length,
      documents,
    };

  } catch (error) {
    console.error("Retriever Agent Error:", error.message);
    throw error;
  }
};

module.exports = retrieverAgent;
