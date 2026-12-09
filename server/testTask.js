
const taskAgent = require("./src/agents/taskAgent");

const testTask = async () => {
  try {
    const context = `
NeuroFlow is an AI workflow automation platform.
It uses Llama 3.1 8B through Ollama to generate answers.
`;

    const result = await taskAgent(
      "extract_information",
      context,
      "Extract the platform name and the AI model it uses."
    );

    console.log("\nTask Agent Result:\n");
    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error("Task Agent Test Failed:", error.message);
  }
};

testTask();
