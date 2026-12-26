const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";

const generateEmbedding = async (input) => {
  const isSingleText = typeof input === "string";

  const texts = isSingleText ? [input] : input;

  if (
    !Array.isArray(texts) ||
    texts.length === 0 ||
    texts.some((text) => typeof text !== "string" || !text.trim())
  ) {
    throw new Error("Valid text input is required.");
  }

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/embed`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "nomic-embed-text",
        input: texts,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();

    if (
      !Array.isArray(data.embeddings) ||
      data.embeddings.length !== texts.length ||
      data.embeddings.some(
        (embedding) =>
          !Array.isArray(embedding) || embedding.length !== 768
      )
    ) {
      throw new Error("Invalid embeddings received from Ollama.");
    }

    return isSingleText ? data.embeddings[0] : data.embeddings;
  } catch (error) {
    console.error("Embedding generation error:", error.message);
    throw error;
  }
};

module.exports = generateEmbedding;
