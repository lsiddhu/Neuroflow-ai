
const plannerAgent = require("./plannerAgent");
const retrieverAgent = require("./retrieverAgent");
const taskAgent = require("./taskAgent");

const orchestratorAgent = async (userId, userTask) => {
  try {
    // 1. Validate input
    if (!userId) {
      throw new Error("Authenticated user ID is required.");
    }

    if (!userTask || typeof userTask !== "string" || !userTask.trim()) {
      throw new Error("A valid user task is required.");
    }

    // 2. Generate execution plan
    const plan = await plannerAgent(userTask.trim());

    const executionResults = [];
    let previousContext = "";

    // 3. Execute plan sequentially
    for (const step of plan.steps) {
      let stepResult;

      switch (step.action) {
        case "retrieve_document":
        case "search_documents": {
          const retrieval = await retrieverAgent(
            userId,
            step.description,
            5
          );

          previousContext = retrieval.documents
            .map((doc) => doc.content)
            .filter(Boolean)
            .join("\n\n");

          stepResult = {
            success: true,
            action: step.action,
            count: retrieval.count,
            documents: retrieval.documents,
          };

          break;
        }

        case "extract_information":
        case "analyze_information":
        case "compare_documents":
        case "answer_question":
        case "generate_summary":
        case "generate_report": {
          if (!previousContext.trim()) {
            throw new Error(
              `No document context available for step ${step.step}.`
            );
          }

          // Map planner actions to supported Task Agent actions.
          const taskAction = [
            "extract_information",
            "analyze_information",
            "compare_documents",
            "answer_question",
          ].includes(step.action)
            ? step.action
            : "answer_question";

          const taskResult = await taskAgent(
            taskAction,
            previousContext,
            step.description
          );

          stepResult = taskResult;

          // Preserve previous context for subsequent steps.
          break;
        }

        default:
          throw new Error(
            `Unsupported action in execution plan: ${step.action}`
          );
      }

      executionResults.push({
        step: step.step,
        description: step.description,
        action: step.action,
        success: true,
        result: stepResult,
      });
    }

    // 4. Return unified execution result
    return {
      success: true,
      message: "Workflow executed successfully.",
      goal: plan.goal,
      totalSteps: plan.steps.length,
      completedSteps: executionResults.length,
      finalAnswer: executionResults
        .filter((step) => step.result?.result)
        .map((step) => step.result.result)
        .join("\n\n"),
      results: executionResults,
    };

  } catch (error) {
    console.error("Orchestrator Agent Error:", error.message);

    throw error;
  }
};

module.exports = orchestratorAgent;
