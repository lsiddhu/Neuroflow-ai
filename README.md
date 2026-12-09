# NeuroFlow 🧠

### AI-Powered Document Intelligence & Workflow Automation Platform

NeuroFlow is an AI-powered document intelligence platform designed to help users upload documents, process their content, and retrieve meaningful information through natural-language questions.

The platform uses **Retrieval-Augmented Generation (RAG)** to provide answers grounded in uploaded documents rather than relying entirely on the language model's general knowledge.

NeuroFlow integrates a multi-agent architecture consisting of Planner, Retriever, Task, and Orchestrator agents to coordinate document retrieval and information extraction.

The language model currently used for answer generation is **Llama 3.1 8B through Ollama**.

---

## Table of Contents

1. Project Overview
2. Key Features
3. Technology Stack
4. System Architecture
5. How NeuroFlow Works
6. Multi-Agent Architecture
7. RAG Pipeline
8. Project Structure
9. Installation and Setup
10. Environment Configuration
11. Running the Application
12. Backend API Documentation
13. Authentication and Security
14. Document Processing
15. Frontend Architecture
16. Error Handling
17. Current Development Status
18. Future Roadmap
19. Contributing
20. License

---

## 1. Project Overview

NeuroFlow aims to make information stored in documents easier to access and understand.

Users can upload supported documents and ask questions about their contents. NeuroFlow processes the uploaded files, extracts their text, divides the content into smaller chunks, generates embeddings, and stores the resulting information for semantic retrieval.

When a user asks a question, the platform retrieves relevant document chunks and provides them as context to the language model.

The system then generates an answer based on the retrieved information.

### Core Objectives

- Simplify document-based information retrieval.
- Enable natural-language interaction with uploaded documents.
- Reduce the need to manually search through large documents.
- Provide context-aware AI-generated answers.
- Maintain user-specific document access.
- Use an agent-based architecture to coordinate AI tasks.

---

## 2. Key Features

### User Authentication

- User registration and login.
- JWT-based authentication.
- Protected backend routes.
- User-specific document access.
- Persistent authentication state using Zustand.

### Document Management

- Upload supported documents.
- Store document metadata in MongoDB.
- Extract text from uploaded documents.
- Divide extracted content into smaller chunks.
- Generate embeddings for semantic retrieval.
- Prevent duplicate uploads for the same user.
- Retrieve uploaded documents.
- Retrieve individual document information.
- Retrieve document chunks.
- Delete documents and their associated chunks.

### AI-Powered Document Question Answering

- Ask questions using natural language.
- Retrieve relevant document chunks through semantic search.
- Generate answers using Llama 3.1 8B through Ollama.
- Provide answers based on uploaded document context.
- Handle questions when relevant information is unavailable.

### Multi-Agent Architecture

NeuroFlow includes four main agents:

- Planner Agent
- Retriever Agent
- Task Agent
- Orchestrator Agent

These agents coordinate planning, retrieval, information extraction, and task execution.

---

## 3. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Frontend development and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling |
| Zustand | Authentication and application state |
| Axios | Backend API communication |
| React Router | Client-side navigation |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| Multer | File uploads |
| Ollama | Local language model runtime |
| Llama 3.1 8B | AI answer generation |

### AI and Document Processing

| Component | Purpose |
|---|---|
| Text Extraction Service | Extracts text from uploaded documents |
| Text Chunking Service | Splits extracted text into chunks |
| Embedding Service | Generates vector embeddings |
| Semantic Retrieval | Finds relevant document chunks |
| RAG Pipeline | Generates context-grounded answers |
| Agent Architecture | Coordinates AI tasks |

---

## 4. System Architecture

NeuroFlow follows a client-server architecture.

The React frontend communicates with the Express backend through REST APIs. The backend manages authentication, document processing, database operations, semantic retrieval, and AI interactions.

### High-Level Architecture

```text
                 USER
                   |
                   v
          React Frontend (Vite)
                   |
                   v
            Axios API Client
                   |
                   v
          Express Backend API
                   |
          +--------+--------+
          |                 |
          v                 v
     Authentication    Document APIs
          |                 |
          v                 v
       JWT Auth          Multer Upload
                            |
                            v
                    Text Extraction
                            |
                            v
                      Text Chunking
                            |
                            v
                     Embedding Service
                            |
                            v
                       MongoDB
                            |
                            v
                    Semantic Retrieval
                            |
                            v
                       RAG Pipeline
                            |
                            v
                     AI Agent System
                            |
                            v
                    Ollama / Llama 3.1
                            |
                            v
                      AI Response
                            |
                            v
                     React Frontend
```

---

## 5. How NeuroFlow Works

The application follows two primary processes.

### A. Document Upload and Processing

1. The user logs into NeuroFlow.
2. The user selects a document.
3. The frontend sends the file to the backend.
4. Multer handles the uploaded file.
5. The backend generates a SHA-256 hash.
6. The backend checks whether the same user has already uploaded the document.
7. Document metadata is stored in MongoDB.
8. The Text Extraction Service extracts the document content.
9. The Text Chunking Service divides the extracted text into smaller sections.
10. The Embedding Service generates embeddings for the chunks.
11. The document chunks and their embeddings are stored in MongoDB.

### B. Question Answering

1. The user submits a natural-language question.
2. The backend receives the question.
3. The retrieval system generates or uses the query representation required for semantic search.
4. Relevant document chunks are retrieved.
5. Retrieved content is passed into the RAG/agent processing pipeline.
6. The language model generates an answer using the available context.
7. The generated answer is returned to the frontend.
8. The frontend displays the answer to the user.

If relevant document content is unavailable, NeuroFlow can return a response indicating that the uploaded documents do not contain enough information to answer the question.

---

## 6. Multi-Agent Architecture

NeuroFlow uses an agent-based architecture to organize AI operations into separate responsibilities.

### Planner Agent

The Planner Agent analyzes the incoming request and determines the task that needs to be performed.

Responsibilities:

- Understand the user's instruction.
- Identify the required operation.
- Prepare the task for execution.
- Coordinate the next processing step.

### Retriever Agent

The Retriever Agent is responsible for obtaining relevant information from the document knowledge base.

Responsibilities:

- Retrieve relevant document content.
- Work with semantic search results.
- Provide contextual information for downstream tasks.

### Task Agent

The Task Agent processes the retrieved context according to the requested instruction.

Responsibilities:

- Extract requested information.
- Analyze relevant document content.
- Generate structured task results.
- Return the processed information.

### Orchestrator Agent

The Orchestrator Agent coordinates the agent execution process.

Responsibilities:

- Coordinate the Planner Agent.
- Invoke the Retriever Agent.
- Pass relevant context to the Task Agent.
- Collect and return the final result.

### Agent Execution Flow

```text
             User Instruction
                    |
                    v
              Planner Agent
                    |
                    v
             Retriever Agent
                    |
                    v
             Relevant Context
                    |
                    v
                Task Agent
                    |
                    v
             Processed Result
                    |
                    v
             Orchestrator Agent
                    |
                    v
               Final Output
```

The exact execution order and delegation logic are implemented in the respective agent services.

---

## 7. Retrieval-Augmented Generation (RAG)

RAG is the core mechanism used by NeuroFlow for document-based question answering.

Instead of asking the language model to answer a question without supporting information, NeuroFlow retrieves relevant document content and supplies it as context.

### RAG Workflow

```text
             Uploaded Documents
                     |
                     v
               Text Extraction
                     |
                     v
                Text Chunking
                     |
                     v
                 Embeddings
                     |
                     v
              Document Storage
                     |
                     |
             User's Question
                     |
                     v
              Query Processing
                     |
                     v
             Semantic Retrieval
                     |
                     v
             Relevant Text Chunks
                     |
                     v
              Context Preparation
                     |
                     v
                Llama 3.1 8B
                     |
                     v
               Generated Answer
```

### Why RAG?

RAG helps NeuroFlow:

- Answer questions using user-uploaded information.
- Retrieve relevant sections without reading entire documents repeatedly.
- Reduce unsupported answers by supplying relevant context.
- Work with multiple uploaded documents.
- Keep document knowledge separate from the language model itself.

---

## 8. Project Structure

The project is divided into two main applications: `client` and `server`.

```text
NeuroFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── documentService.js
│   │   │
│   │   ├── store/
│   │   │   └── authStore.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── agents/
│   │   │   ├── plannerAgent.js
│   │   │   ├── retrieverAgent.js
│   │   │   ├── taskAgent.js
│   │   │   └── orchestratorAgent.js
│   │   │
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

This is a high-level structure. Refer to the actual repository for the complete list of files.

---

## 9. Installation and Setup

### Prerequisites

Install the following before running NeuroFlow:

- Node.js
- npm
- MongoDB Atlas account or compatible MongoDB instance
- Ollama
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/lsiddhu/Neuroflow-ai
```

Navigate into the project:

```bash
cd NeuroFlow
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Backend Environment

Create the backend environment file using the variable names expected by the existing backend source code.

Typical configuration values include:

```env
PORT=5003

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

OLLAMA_BASE_URL=http://localhost:11434
```

The variable names above are illustrative. Confirm the exact names used by your configuration and service files before running the application.

Never commit real credentials or secrets.

### Step 4: Start Ollama

Install Ollama and download the language model:

```bash
ollama pull llama3.1:8b
```

Start Ollama:

```bash
ollama serve
```

Verify the model is available:

```bash
ollama list
```

### Step 5: Start the Backend

From the `server` directory, use the development script defined in `server/package.json`.

For example, if configured with a development script:

```bash
npm run dev
```

The backend is configured to run on port `5003`.

Expected server output:

```text
Database connected
File cleanup service started.
NeuroFlow server running on port 5003
```

### Step 6: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 7: Configure Frontend

The current Axios API client uses:

```javascript
baseURL: "http://localhost:5003/api"
```

If the backend URL changes, update the API client accordingly.

### Step 8: Start the Frontend

```bash
npm run dev
```

The frontend development server is configured for port `5174`.

Open:

```text
http://localhost:5174
```

---

## 10. Environment Configuration

NeuroFlow requires configuration for the backend database, authentication, and AI model connectivity.

| Configuration | Description |
|---|---|
| Server port | Backend listening port |
| MongoDB URI | Database connection |
| JWT secret | Token signing secret |
| Ollama URL | Local Ollama service address |

Use strong secrets and keep environment files outside version control.

Do not publish:

- MongoDB credentials.
- JWT secrets.
- API keys.
- Private environment files.
- User authentication tokens.

---

## 11. Running the Application

NeuroFlow requires the backend, frontend, MongoDB, and Ollama to be available.

| Service | Port |
|---|---:|
| React / Vite frontend | 5174 |
| Express backend | 5003 |
| Ollama | 11434 |
| MongoDB | Depends on connection configuration |

### Recommended Startup Order

1. Start MongoDB or confirm MongoDB Atlas connectivity.
2. Start Ollama.
3. Start the NeuroFlow backend.
4. Start the React frontend.
5. Open the application in the browser.
6. Register or log in.
7. Upload a document.
8. Ask questions about its content.

---

## 12. Backend API Documentation

The backend exposes REST API endpoints through Express.

Base URL:

```text
http://localhost:5003/api
```

Protected routes require a valid JWT.

### Authentication

Authentication endpoints are implemented in the authentication module.

The frontend uses the stored authentication token to authorize API requests.

Authorization header:

```http
Authorization: Bearer <JWT_TOKEN>
```

Consult the actual authentication router for the exact registration, login, profile, and logout endpoint paths.

### Document APIs

#### Upload Document

```http
POST /api/documents/upload
```

Authentication: Required.

Request content type:

```text
multipart/form-data
```

Form field:

```text
document
```

Example:

```bash
curl -X POST http://localhost:5003/api/documents/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "document=@sample.pdf"
```

Successful response structure:

```json
{
  "success": true,
  "message": "Document uploaded and processed successfully.",
  "document": {
    "id": "DOCUMENT_ID",
    "originalName": "sample.pdf",
    "status": "COMPLETED",
    "fileExpiresAt": "EXPIRY_DATE"
  }
}
```

The exact response values depend on the current controller implementation.

#### Get All Documents

```http
GET /api/documents
```

Authentication: Required.

Returns documents belonging to the authenticated user.

Example response structure:

```json
{
  "success": true,
  "count": 1,
  "documents": []
}
```

#### Get Document by ID

```http
GET /api/documents/:id
```

Authentication: Required.

Returns the requested document if it belongs to the authenticated user.

#### Get Document Chunks

```http
GET /api/documents/:id/chunks
```

Authentication: Required.

Returns the chunks associated with the requested document.

#### Delete Document

```http
DELETE /api/documents/:id
```

Authentication: Required.

Deletes the document record and its associated chunks. The backend also attempts to remove the stored original file.

### Semantic Search API

```http
POST /api/search
```

Authentication: Use the existing route middleware configuration.

Request:

```json
{
  "query": "What AI model does NeuroFlow use?"
}
```

The endpoint performs semantic retrieval and returns an answer with relevant document results.

A successful response includes:

- Success status.
- Answer message.
- Result count.
- Retrieved document chunks and associated metadata.

### Orchestrator API

```http
POST /api/orchestrator
```

The orchestrator endpoint coordinates the agent-based processing pipeline.

Example request:

```json
{
  "instruction": "Extract the platform name and the AI model it uses."
}
```

The exact request schema should be confirmed against the current orchestrator controller.

---

## 13. Authentication and Security

NeuroFlow uses JWT-based authentication.

### Authentication Flow

1. A user registers or logs in.
2. The backend validates the credentials.
3. The backend returns an authentication token.
4. The frontend stores authentication state through Zustand persistence.
5. Axios reads the stored token.
6. The token is attached to protected API requests.
7. The backend authentication middleware validates the token.

### User Data Isolation

Document operations are scoped to the authenticated user.

The backend uses the authenticated user ID when retrieving, creating, and deleting document records and chunks.

This prevents one authenticated user from accessing another user's document knowledge through the protected document APIs.

### Security Considerations

- Keep JWT secrets private.
- Validate uploaded files.
- Limit file sizes.
- Protect sensitive API routes.
- Avoid exposing file system paths.
- Scope database operations by authenticated user.
- Do not commit `.env` files.
- Use HTTPS in production.

---

## 14. Document Processing

Document processing is a central part of NeuroFlow.

### Processing Stages

**1. File Upload**

Multer handles the incoming document.

**2. Duplicate Detection**

The backend generates a SHA-256 hash and checks whether the authenticated user has already uploaded the same file.

**3. Metadata Storage**

The document record stores information such as:

- Original filename.
- Stored filename.
- File path.
- MIME type.
- File size.
- File hash.
- Owner.
- Processing status.

**4. Text Extraction**

The Text Extraction Service extracts text from the uploaded document.

**5. Chunking**

The Text Chunking Service divides the extracted text into smaller sections.

**6. Embedding Generation**

The Embedding Service generates vector representations of the chunks.

**7. Database Storage**

Document chunks and their embeddings are stored in MongoDB.

### Why Chunking?

Large documents can contain more information than is practical to provide to a language model in a single context.

Chunking makes it possible to retrieve smaller, relevant sections instead of processing the entire document for every question.

### Why Embeddings?

Embeddings represent text in a numerical vector space.

Semantic retrieval uses these representations to identify content related to the user's question, even when the wording differs.

---

## 15. Frontend Architecture

The NeuroFlow frontend is built using React and Tailwind CSS.

### Design Direction

The interface follows a modern, minimal workspace design.

Design principles:

- White main workspace.
- Dark navy sidebar.
- Electric-blue accents.
- Clean typography.
- Minimal visual clutter.
- Responsive layouts.
- Clear document organization.
- Dedicated AI assistant interface.

### State Management

Zustand manages authentication state.

The authentication store maintains:

- User information.
- JWT token.
- Authentication status.
- Login action.
- Logout action.

Persistent storage uses the Zustand persistence middleware.

### API Communication

Axios provides a centralized API client.

The API client:

- Uses the backend API base URL.
- Reads the stored authentication token.
- Adds the Bearer token to requests.
- Centralizes backend communication.

---

## 16. Error Handling

NeuroFlow handles several possible failure scenarios.

| Scenario | Expected behavior |
|---|---|
| Invalid authentication | Reject protected request |
| Missing upload file | Return upload validation error |
| Duplicate document | Return conflict response |
| Document not found | Return not-found response |
| No relevant chunks | Return an appropriate retrieval response |
| AI generation failure | Return an error response |
| Database failure | Return a server error |

The frontend should display useful error messages instead of silently failing.

---

## 17. Current Development Status

The current MVP focuses on document intelligence rather than a full workflow automation builder.

### Implemented Core Capabilities

- User authentication.
- Protected backend routes.
- Document upload backend.
- Text extraction.
- Text chunking.
- Embedding generation.
- MongoDB document and chunk storage.
- Semantic retrieval.
- RAG question answering.
- Planner Agent.
- Retriever Agent.
- Task Agent.
- Orchestrator Agent.
- User-specific document isolation.
- Document retrieval and deletion APIs.

### Frontend Integration

The dashboard is being connected to the existing backend for:

- Document upload.
- Document library retrieval.
- AI question answering.

The exact completion status of these frontend integrations should be verified against the latest repository.

---

## 18. Future Roadmap

The following are potential future improvements and are not part of the current MVP unless separately implemented.

### Phase 1 – Complete Document Intelligence

- Complete dashboard-to-backend integration.
- Improve document processing status handling.
- Improve upload validation and error reporting.
- Improve AI answer presentation.
- Add document deletion controls to the frontend.
- Improve source-document references in answers.

### Phase 2 – Enhanced AI Capabilities

- More advanced agent coordination.
- Better retrieval strategies.
- Improved context management.
- Structured document analysis.
- Conversation history persistence.
- Support for additional document formats.

### Phase 3 – Workflow Automation

- Visual workflow builder.
- Reusable AI workflows.
- Custom agent configurations.
- Multi-step task execution.
- Workflow execution history.

### Phase 4 – Advanced Platform Features

- Team workspaces.
- Document collections.
- Shared knowledge bases.
- Advanced analytics.
- Workflow monitoring.
- Additional AI model integrations.

---

## 19. Contributing

Contributions and suggestions are welcome.

Suggested contribution process:

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes.
4. Test the implementation.
5. Submit a pull request.

Keep changes consistent with the existing project architecture.

---

## 20. License

A license has not yet been specified for this project.

Add an appropriate license file before distributing or accepting contributions under an open-source license.

---

## Project Summary

NeuroFlow combines document processing, semantic search, Retrieval-Augmented Generation, and multi-agent coordination into a single AI-powered platform.

Its core purpose is to turn static documents into an interactive knowledge base where users can retrieve information and ask questions using natural language.

**NeuroFlow — Your documents. Your knowledge. Powered by AI.**
