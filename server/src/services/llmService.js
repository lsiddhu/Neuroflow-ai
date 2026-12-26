const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";

const generateResponse = async (prompt) => {
  if (!prompt || typeof prompt !== "string") {
    throw new Error("A valid prompt is required.");
  }

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3.1:8b",
        messages: [
          {
            role: "system",
            content: `You are NeuroFlow's document question-answering assistant.

              Your responsibility is to answer questions using only the document context provided by the user.

              STRICT RULES:
              1. Use only information explicitly supported by the provided document context.
              2. Never use your general knowledge to fill missing information.
              3. If the answer is not present in the context, respond:
                "The documents do not contain enough information to answer this question."
              4. Do not guess names, dates, locations, numbers, or other personal details.
              5. If multiple documents provide conflicting information, mention the conflict.
              6. Keep answers clear, accurate, and concise.

              IMPORTANT:
              A document being retrieved does not automatically mean it contains the answer.
              Always verify that the context supports the requested information.`
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.message?.content) {
      throw new Error("Invalid response received from Ollama.");
    }

    return data.message.content;
  } catch (error) {
    console.error("LLM generation error:", error.message);
    throw error;
  }
};

module.exports = generateResponse;
