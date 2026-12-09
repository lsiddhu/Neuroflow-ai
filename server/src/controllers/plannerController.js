
const plannerAgent = require("../agents/plannerAgent");

const createPlan = async (req, res) => {
  try {
    const { task } = req.body;

    if (!task || typeof task !== "string" || !task.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid task.",
      });
    }

    const plan = await plannerAgent(task.trim());

    return res.status(200).json({
      success: true,
      message: "Execution plan generated successfully.",
      plan,
    });

  } catch (error) {
    console.error("Planner Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate execution plan.",
    });
  }
};

module.exports = { createPlan };
