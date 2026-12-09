const chunkText = require("./src/services/textChunkingService");

const sampleText = `
NeuroFlow is an AI-powered workflow automation platform.
It helps users build intelligent workflows and manage AI agents.
Users can upload documents and extract their text.
The platform generates embeddings using Nomic Embed Text.
Semantic search retrieves relevant information using cosine similarity.
Llama 3.1 8B generates answers through Ollama.
`;

const chunks = chunkText(sampleText, 100, 20);

console.log("\nGenerated chunks:\n");

chunks.forEach((chunk, index) => {
  console.log(`Chunk ${index + 1}:`);
  console.log(chunk);
  console.log("Length:", chunk.length);
  console.log("-------------------------");
});