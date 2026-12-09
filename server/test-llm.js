
const generateResponse = require("./src/services/llmService");

const testLLM = async () => {
  try {
    console.log("Testing NeuroFlow LLM...");

    const result = await generateResponse(
      "Explain what NeuroFlow is in 3 sentences."
    );

    console.log("\nLlama Response:\n");
    console.log(result);

  } catch (error) {
    console.error("Test failed:", error.message);
  }
};

testLLM();
