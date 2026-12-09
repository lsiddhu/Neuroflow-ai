
const retrieverAgent = require("../agents/retrieverAgent");

const retrieveDocuments = async (req, res) => {
  try {
    const { query, limit } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid retrieval query.",
      });
    }

    const result = await retrieverAgent(
      req.user.id,
      query.trim(),
      limit
    );

    return res.status(200).json({
      ...result,
    });

  } catch (error) {
    console.error("Retriever Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve document information.",
    });
  }
};

module.exports = { retrieveDocuments };
