
const plannerAgent = require("./src/agents/plannerAgent");

const testPlanner = async () => {
  try {
    const plan = await plannerAgent(
      "Read my uploaded document and summarize its key points."
    );

    console.log("\nGenerated Execution Plan:\n");
    console.log(JSON.stringify(plan, null, 2));

  } catch (error) {
    console.error("Planner Test Failed:", error.message);
  }
};

testPlanner();
