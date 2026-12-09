
const semanticSearch = require("../services/semanticSearchService");
const generateResponse = require("../services/llmService");

const searchDocuments = async (req, res) => {
  try {
    const { query, limit } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid search query.",
      });
    }

    const searchLimit = Math.min(
      Math.max(Number(limit) || 5, 1),
      20
    );

    // Retrieve relevant document chunks
    const results = await semanticSearch(
      req.user.id,
      query.trim(),
      searchLimit
    );

    if (results.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No relevant document content found.",
        answer: "I couldn't find relevant information in your uploaded documents to answer this question.",
        count: 0,
        results: [],
      });
    }

    // Prepare retrieved document context
    const context = results
      .map((item, index) => {
        return `
    [SOURCE ${index + 1}]
    Document: ${item.documentName}
    Content:
    ${item.content}
    [/SOURCE ${index + 1}]
    `;
      })
      .join("\n");

    // Generate contextual answer using Llama
    const prompt = `
      You are answering a question using retrieved document sources.

      STRICT INSTRUCTIONS:
      1. Answer using ONLY the information in the provided sources.
      2. Do not use outside knowledge or assumptions.
      3. Check whether the sources actually contain information that answers the question.
      4. A source being retrieved does not mean it is relevant.
      5. If the answer cannot be found, respond exactly:
        "The documents do not contain enough information to answer this question."
      6. Never invent personal information, names, dates, or facts.
      7. If multiple sources disagree, explain the disagreement.
      8. Keep the answer clear and concise.

      DOCUMENT SOURCES:
      ${context}

      USER QUESTION:
      ${query.trim()}

      ANSWER:
      `;

    const answer = await generateResponse(prompt);

    return res.status(200).json({
      success: true,
      message: "Document question answered successfully.",
      answer,
      count: results.length,
      results,
    });

  } catch (error) {
    console.error("RAG controller error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate document answer.",
    });
  }
};

module.exports = { searchDocuments };
