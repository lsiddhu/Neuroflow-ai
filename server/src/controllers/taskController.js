
const taskAgent = require("../agents/taskAgent");

const executeTask = async (req, res) => {
  try {
    const { action, context, instruction } = req.body;

    if (!action || !context || !instruction) {
      return res.status(400).json({
        success: false,
        message: "Action, context and instruction are required.",
      });
    }

    const result = await taskAgent(
      action,
      context,
      instruction
    );

    return res.status(200).json({
      success: true,
      message: "Task executed successfully.",
      task: result,
    });

  } catch (error) {
    console.error("Task Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to execute task.",
    });
  }
};

module.exports = { executeTask };
