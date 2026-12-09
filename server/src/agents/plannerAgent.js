
const generateResponse = require("../services/llmService");

const plannerAgent = async (userTask) => {
  if (!userTask || typeof userTask !== "string" || !userTask.trim()) {
    throw new Error("A valid user task is required.");
  }

  const prompt = `
You are the Planner Agent of NeuroFlow, an AI workflow automation platform.

Your job is to understand the user's task and create a clear execution plan.

Break the task into small, logical steps.

Available actions:
- retrieve_document
- search_documents
- extract_information
- analyze_information
- compare_documents
- generate_summary
- generate_report
- answer_question

Rules:
1. Return only valid JSON.
2. Do not execute any task.
3. Do not invent information about uploaded documents.
4. Use only the available actions listed above.
5. Keep the plan simple and logically ordered.
6. Each step must have a clear description.
7. Create between 1 and 8 steps.

Use this exact JSON structure:

{
  "goal": "Brief description of the user's goal",
  "steps": [
    {
      "step": 1,
      "action": "search_documents",
      "description": "Description of the task"
    }
  ]
}

USER TASK:
${userTask.trim()}
`;

  const response = await generateResponse(prompt);

  let plan;

  try {
    const jsonStart = response.indexOf("{");
    const jsonEnd = response.lastIndexOf("}");

    if (jsonStart === -1 || jsonEnd === -1 || jsonEnd < jsonStart) {
    throw new Error("No valid JSON object found in AI response.");
    }

    const cleanedResponse = response.slice(jsonStart, jsonEnd + 1);

    plan = JSON.parse(cleanedResponse);
  } catch (error) {
    console.error("Planner Agent JSON parsing error:", error.message);
    throw new Error("Planner Agent returned an invalid execution plan.");
  }

  const allowedActions = [
    "retrieve_document",
    "search_documents",
    "extract_information",
    "analyze_information",
    "compare_documents",
    "generate_summary",
    "generate_report",
    "answer_question",
    ];

    if (
    typeof plan.goal !== "string" ||
    !plan.goal.trim() ||
    !Array.isArray(plan.steps) ||
    plan.steps.length === 0 ||
    plan.steps.length > 8
    ) {
    throw new Error("Planner Agent returned an incomplete execution plan.");
    }

    plan.steps.forEach((step, index) => {
    if (
        step.step !== index + 1 ||
        !allowedActions.includes(step.action) ||
        typeof step.description !== "string" ||
        !step.description.trim()
    ) {
        throw new Error(`Planner Agent returned an invalid step at position ${index + 1}.`);
    }
    });

  return plan;
};

module.exports = plannerAgent;
