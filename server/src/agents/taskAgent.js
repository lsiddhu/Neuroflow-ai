
const generateResponse = require("../services/llmService");

const taskAgent = async (action, context, instruction) => {
  try {
    // 1. Validate action
    const allowedActions = [
      "extract_information",
      "analyze_information",
      "compare_documents",
      "answer_question",
    ];

    if (!allowedActions.includes(action)) {
      throw new Error("Unsupported task action.");
    }

    // 2. Validate context
    if (!context || typeof context !== "string" || !context.trim()) {
      throw new Error("Valid document context is required.");
    }

    // 3. Validate instruction
    if (
      !instruction ||
      typeof instruction !== "string" ||
      !instruction.trim()
    ) {
      throw new Error("A valid task instruction is required.");
    }

    // 4. Generate task prompt
    const prompt = `
You are the Task Agent of NeuroFlow, an AI workflow automation platform.

Your responsibility is to process retrieved document information
according to the requested action.

TASK ACTION:
${action}

USER INSTRUCTION:
${instruction.trim()}

DOCUMENT CONTEXT:
${context}

STRICT RULES:
1. Use only the provided document context.
2. Never invent facts or information.
3. If information is missing, clearly mention it.
4. Do not claim to have accessed documents that are not provided.
5. Keep the response accurate and relevant.
6. Do not execute actions outside your assigned task.

Perform the requested task and return the result clearly.
`;

    // 5. Generate response using Ollama
    const result = await generateResponse(prompt);

    // 6. Return task result
    return {
      success: true,
      action,
      instruction: instruction.trim(),
      result,
    };

  } catch (error) {
    console.error("Task Agent Error:", error.message);
    throw error;
  }
};

module.exports = taskAgent;
