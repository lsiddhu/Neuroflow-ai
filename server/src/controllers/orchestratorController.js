
const orchestratorAgent = require("../agents/orchestratorAgent");

const executeWorkflow = async (req, res) => {
  try {
    const { userTask } = req.body;

    // Validate request
    if (!userTask || typeof userTask !== "string" || !userTask.trim()) {
      return res.status(400).json({
        success: false,
        message: "A valid user task is required.",
      });
    }

    // Get authenticated user ID
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication is required.",
      });
    }

    // Execute workflow
    const result = await orchestratorAgent(
      userId,
      userTask.trim()
    );

    return res.status(200).json({
      success: true,
      message: "Workflow executed successfully.",
      workflow: result,
    });

  } catch (error) {
    console.error("Orchestrator Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to execute workflow.",
      error: error.message,
    });
  }
};

module.exports = { executeWorkflow };
