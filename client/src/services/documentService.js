
import api from "./api";

// Upload a document
export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append("document", file);

  const response = await api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};
// Ask a question against the logged-in user's documents using the existing RAG API.
export const askDocumentQuestion = async (query) => {
  const response = await api.post("/search", { query });
  return response.data;
};

// Fetch all uploaded documents
export const getUserDocuments = async () => {
  const response = await api.get("/documents");
  return response.data;
};

// Fetch a specific document
export const getDocumentById = async (id) => {
  const response = await api.get(`/documents/${id}`);
  return response.data;
};

// Delete a document
export const deleteDocument = async (id) => {
  const response = await api.delete(`/documents/${id}`);
  return response.data;
};
