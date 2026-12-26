require("dotenv").config();

  const dns = require("node:dns");
  dns.setServers(["1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { startFileCleanup } = require("./services/fileCleanupService");
const app = express();

const authRoutes = require("./routes/authRoutes");
const documentRoutes=require("./routes/documentRoutes");
const SearchRoutes=require("./routes/searchRoutes")
const plannerRoutes=require("./routes/plannerRoutes")
const retrieverRoutes=require("./routes/retrieverRoutes")
const taskRoutes=require("./routes/taskRoutes")
const orchestratorRoutes=require("./routes/orchestratorRoutes")

app.use(
  cors({
    origin:  import.meta.env.VITE_CLIENT_URL || "http://localhost:5174",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/search", SearchRoutes);
app.use("/api/planner", plannerRoutes);
app.use("/api/retriever", retrieverRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/orchestrator", orchestratorRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NeuroFlow API is running",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

const PORT = process.env.PORT || 5003;

const startServer = async () => {
  await connectDB();
  startFileCleanup();

  app.listen(PORT, () => {
    console.log(`NeuroFlow server running on port ${PORT}`);
  });
};

startServer();
