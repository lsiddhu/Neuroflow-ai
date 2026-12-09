
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["1.1.1.1"]);

require("./src/models/Document");
require("./src/models/DocumentChunk");
const mongoose = require("mongoose");
const retrieverAgent = require("./src/agents/retrieverAgent");

const testRetriever = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.DATABASE_URL);

    console.log("MongoDB connected.");

    // Replace this with your authenticated user's MongoDB ID
    const userId = "6b05421fb56bccd6e819dc92"; // Example user ID for testing

    const query = "What is NeuroFlow and which AI model does it use?";

    // Execute Retriever Agent
    const result = await retrieverAgent(
      userId,
      query,
      5
    );

    console.log("\nRetriever Agent Result:\n");
    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error("Retriever Test Failed:", error.message);

  } finally {
    await mongoose.disconnect();
  }
};

testRetriever();
