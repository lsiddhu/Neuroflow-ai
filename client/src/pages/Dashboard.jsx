
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

import {
  uploadDocument,
  getUserDocuments,
  askDocumentQuestion,
  deleteDocument,
} from "../services/documentService";

const Icon = ({ name, size = 18 }) => {
  const icons = {
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    file: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M8 13h8 M8 17h8",
    chat: "M21 11.5a8.5 8.5 0 01-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1121 11.5z",
    search: "M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.35-4.35",
    upload: "M12 16V4 M7 9l5-5 5 5 M4 20h16",
    settings: "M12 8a4 4 0 100 8 4 4 0 000-8z M19.4 15a1.7 1.7 0 00.3 1.8l.1.1-1.4 1.4-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5v.2h-2v-.2a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.8.3l-.1.1-1.4-1.4.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H8v-2h.2a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.8l-.1-.1 1.4-1.4.1.1a1.7 1.7 0 001.8.3 1.7 1.7 0 001-1.5V5h2v.2a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1 1.4 1.4-.1.1a1.7 1.7 0 00-.3 1.8 1.7 1.7 0 001.5 1h.2v2h-.2a1.7 1.7 0 00-1.5 1z",
    logout: "M10 17l5-5-5-5 M15 12H3 M12 3h7a2 2 0 012 2v14a2 2 0 01-2 2h-7",
    spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z",
    clock: "M12 8v4l3 2 M22 12a10 10 0 11-20 0 10 10 0 0120 0z",
    plus: "M12 5v14 M5 12h14",
    send: "M22 2L11 13 M22 2l-7 20-4-9-9-4 20-7z",
    folder: "M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z",
    trash: "M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6 M10 11v5 M14 11v5",
    menu: "M4 6h16 M4 12h16 M4 18h16",
    x: "M18 6L6 18 M6 6l12 12",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [documents, setDocuments] = useState([]);
  const [documentCount, setDocumentCount] = useState(0);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(true);
  const [documentsError, setDocumentsError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deletingDocumentId, setDeletingDocumentId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadError, setUploadError] = useState("");

  const fileInputRef = useRef(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isAsking, setIsAsking] = useState(false);
  const [chatError, setChatError] = useState("");

  const firstName = user?.name?.split(" ")[0] || "there";
  const initial = firstName.charAt(0).toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadMessage("");
      setUploadError("");
    }
  };

  const navItems = [
    { label: "Overview", icon: "grid" },
  ];
  // Fetch logged-in user's documents
  const fetchDocuments = async () => {
    try {
      setIsLoadingDocuments(true);
      setDocumentsError("");

      const data = await getUserDocuments();
      setDocuments(data.documents || []);
      setDocumentCount(data.count ?? data.documents?.length ?? 0);
    } catch (error) {
      console.error("Fetch documents error:", error);
      setDocumentsError(error.response?.data?.message || "Unable to load your documents.");
    } finally {
      setIsLoadingDocuments(false);
    }
  };

  // Fetch documents when dashboard loads
  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload selected document
  const handleUpload = async () => {
    if (!selectedFile || isUploading) return;

    try {
      setIsUploading(true);
      setUploadMessage("");
      setUploadError("");

      const data = await uploadDocument(selectedFile, setUploadProgress);

      setUploadMessage(data.message || "Document uploaded successfully.");
      setSelectedFile(null);
      setUploadProgress(0);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await fetchDocuments();
    } catch (error) {
      console.error("Upload error:", error);

      setUploadError(
        error.response?.data?.message || "Document upload failed."
      );
      if (error.response?.status === 409 || error.response?.data?.existingDocumentId) {
        setSelectedFile(null);
        setUploadProgress(0);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleAskQuestion = async (event) => {
    event.preventDefault();
    const submittedQuestion = question.trim();
    if (!submittedQuestion || isAsking) return;
    setQuestion("");
    setIsAsking(true);
    setChatError("");
    const messageId = `${Date.now()}-${Math.random()}`;
    setChatMessages((messages) => [
      ...messages,
      { id: messageId, question: submittedQuestion, answer: "" },
    ]);
    try {
      const data = await askDocumentQuestion(submittedQuestion);
      setChatMessages((messages) => messages.map((message) =>
        message.id === messageId
          ? { ...message, answer: data.answer || "No answer was returned." }
          : message
      ));
    } catch (error) {
      console.error("Document question error:", error);
      setChatError(error.response?.data?.message || "Unable to get an answer right now.");
      setChatMessages((messages) => messages.map((message) =>
        message.id === messageId
          ? { ...message, answer: "Unable to get an answer right now." }
          : message
      ));
    } finally {
      setIsAsking(false);
    }
  };

  const handleDeleteDocument = async (document) => {
    if (deletingDocumentId) return;

    setDeletingDocumentId(document._id);
    setDeleteError("");
    try {
      await deleteDocument(document._id);
      setDocuments((current) => current.filter((item) => item._id !== document._id));
      setDocumentCount((count) => Math.max(0, count - 1));
    } catch (error) {
      console.error("Delete document error:", error);
      setDeleteError(error.response?.data?.message || `Unable to delete ${document.originalName}.`);
    } finally {
      setDeletingDocumentId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#172033] md:flex xl:h-screen xl:overflow-hidden">

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
            <Icon name="spark" size={19} />
          </div>
          <span className="text-lg font-bold tracking-tight">NeuroFlow</span>
        </div>
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-lg p-2 hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          <Icon name={mobileMenu ? "x" : "menu"} />
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`${mobileMenu ? "flex" : "hidden"} fixed inset-x-0 top-[57px] bottom-0 z-20 w-full flex-col bg-[#111C32] text-white md:sticky md:top-0 md:flex md:h-screen md:w-[245px] md:shrink-0`}>
        <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Icon name="spark" size={21} />
          </div>
          <div>
            <p className="text-[17px] font-bold tracking-tight">NeuroFlow</p>
            <p className="text-[11px] text-slate-400">AI workspace</p>
          </div>
        </div>

        <div className="px-4 pt-5">
          <button className="flex w-full items-center justify-between rounded-lg bg-white/[0.07] px-3 py-3 text-sm text-slate-200">
            <span>{user?.name || "Personal workspace"}</span>
            <span className="text-xs text-slate-400">⌄</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 pt-6">
          <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
            Workspace
          </p>

          {navItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                setMobileMenu(false);
                if (index === 1) navigate("/documents");
                if (index === 2) navigate("/chat");
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                index === 0
                  ? "bg-[#244A91] font-medium text-white"
                  : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
              {index === 0 && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-lg p-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/20 text-sm font-semibold text-blue-300">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user?.name || "Your account"}</p>
              <p className="text-xs text-slate-500">Personal workspace</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <Icon name="logout" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main workspace */}
      <main className="min-w-0 flex-1 xl:flex xl:h-screen xl:flex-col xl:overflow-hidden">

        {/* Top bar */}
        <header className="hidden h-[65px] items-center justify-between border-b border-slate-200 bg-white px-8 md:flex">
          <div className="text-sm text-slate-500">
            Workspace <span className="mx-2 text-slate-300">/</span>
            <span className="font-medium text-slate-800">My documents</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-400">
              <Icon name="search" size={15} />
              Search anything...
              <span className="ml-8 rounded bg-slate-100 px-1.5 py-0.5">⌘ K</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
              {initial}
            </div>
          </div>
        </header>

        <div className="grid min-h-[calc(100vh-65px)] grid-cols-1 xl:grid-cols-[minmax(0,1fr)_520px] xl:min-h-0 xl:flex-1 xl:overflow-hidden">

          {/* Document area */}
          <section className="min-w-0 px-4 py-6 sm:px-7 lg:px-9 xl:overflow-y-auto">

            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#172033] sm:text-[27px]">
                  My documents
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  A home for everything you know.
                </p>
              </div>

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Icon name="plus" size={17} />
                Upload
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt,.md"
                className="hidden"
                disabled={isUploading}
                onChange={handleFileSelect}
              />
            </div>

            {/* Upload area */}
            <div
              onClick={() => !isUploading && fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file && !isUploading) {
                  setSelectedFile(file);
                  setUploadMessage("");
                  setUploadError("");
                }
              }}
              className={`${isUploading ? "cursor-wait" : "cursor-pointer"} rounded-xl border border-dashed border-[#C9D7EC] bg-white px-5 py-12 text-center transition hover:border-blue-400 hover:bg-blue-50/30 sm:py-14`}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                <Icon name="upload" size={23} />
              </div>

              <h2 className="mt-4 text-sm font-semibold text-slate-800">
                {isUploading ? `Uploading document... ${uploadProgress}%` : selectedFile ? selectedFile.name : "Drop your documents here, or browse files"}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                PDF, DOCX, TXT and Markdown · Up to 25 MB
              </p>

              {selectedFile && (
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleUpload();
                  }}
                  className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUploading ? `Uploading ${uploadProgress}%` : "Upload document"}
                </button>
              )}
              {uploadMessage && <p role="status" className="mt-3 text-xs text-emerald-600">{uploadMessage}</p>}
              {uploadError && <p role="alert" className="mt-3 text-xs text-red-600">{uploadError}</p>}
            </div>
            
            {/* Document library */}
            <div className="mt-9">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold">All documents</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Your uploaded knowledge base
                  </p>
                </div>

                <span className="text-xs text-slate-500">
                  {documentCount} {documentCount === 1 ? "file" : "files"}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {deleteError && <p role="alert" className="border-b border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">{deleteError}</p>}
                {isLoadingDocuments ? (
                  <div className="px-5 py-12 text-center text-sm text-slate-400">
                    Loading your documents...
                  </div>
                ) : documentsError ? (
                  <div className="px-5 py-12 text-center text-sm text-red-600">
                    <p role="alert">{documentsError}</p>
                    <button onClick={fetchDocuments} className="mt-3 font-medium text-blue-600 hover:underline">Try again</button>
                  </div>
                ) : documents.length === 0 ? (
                  <div className="px-5 py-14 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-400">
                      <Icon name="folder" size={23} />
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-slate-700">
                      Your documents will appear here
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-slate-400">
                      Upload PDFs, text files and documents to build your personal AI knowledge base.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {documents.map((document) => (
                      <div
                        key={document._id}
                        className="flex items-center justify-between gap-3 px-4 py-4 transition hover:bg-slate-50"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Icon name="file" size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-800">
                              {document.originalName}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {document.createdAt
                                ? new Date(document.createdAt).toLocaleString(undefined, {
                                    dateStyle: "medium",
                                    timeStyle: "short",
                                  })
                                : "Recently added"}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-medium text-blue-700">
                            {document.status || "Uploaded"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteDocument(document)}
                            disabled={Boolean(deletingDocumentId)}
                            aria-label={`Delete ${document.originalName}`}
                            title="Delete document"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Icon name="trash" size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>


            <footer className="mt-8 pb-4 text-center text-xs text-slate-400">
              NeuroFlow · Your intelligence, organized.
            </footer>
          </section>

          {/* AI Assistant panel */}
          <aside className="flex min-h-[600px] flex-col border-t border-slate-200 bg-white xl:sticky xl:top-0 xl:h-full xl:min-h-0 xl:border-l xl:border-t-0">

            <div className="flex h-[55px] items-center justify-between border-b border-slate-100 px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name="spark" size={20} />
                </div>
                <div>
                  <h2 className="text-sm font-semibold">NeuroFlow AI</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Ready to assist
                  </p>
                </div>
              </div>
              <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <Icon name="plus" size={17} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-5 py-6">

              {chatMessages.length === 0 && !isAsking && !chatError ? (
                <>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-medium text-slate-700">
                      <Icon name="file" size={13} /> Document context
                    </p>
                    <p className="mt-2 text-[11px] leading-5 text-slate-400">
                      Upload documents to let NeuroFlow AI answer questions using your files.
                    </p>
                  </div>
                  <div className="mt-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon name="spark" size={23} />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-slate-800">Ask NeuroFlow AI</h3>
                    <p className="mx-auto mt-2 max-w-57.5 text-xs leading-5 text-slate-400">
                      Ask questions about your uploaded documents and get answers grounded in their content.
                    </p>
                  </div>
                </>
              ) : (
                <div className="mt-6 min-h-0 flex-1 space-y-5 overflow-y-auto">
                  {chatMessages.map((message, index) => (
                    <div key={`${index}-${message.question}`} className="space-y-3 text-xs">
                      <p className="rounded-lg bg-blue-50 p-3 text-slate-700"><span className="font-semibold">You</span><br />{message.question}</p>
                      {message.answer ? (
                        <p className="whitespace-pre-wrap rounded-lg border border-slate-200 p-3 leading-5 text-slate-600"><span className="font-semibold text-blue-700">NeuroFlow AI</span><br />{message.answer}</p>
                      ) : (
                        <p className="rounded-lg border border-slate-200 p-3 text-slate-400"><span className="font-semibold text-blue-700">NeuroFlow AI</span><br />Thinking…</p>
                      )}
                    </div>
                  ))}
                  {isAsking && <p className="text-xs text-slate-400">NeuroFlow AI is thinking...</p>}
                  {chatError && <p role="alert" className="text-xs text-red-600">{chatError}</p>}
                </div>
              )}
            </div>

            {/* Chat composer */}
            <div className="border-t border-slate-100 p-4">
              <form
                onSubmit={handleAskQuestion}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm focus-within:border-blue-400 h-31"
              >
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  placeholder="Ask anything about your documents..."
                  rows={3}
                  disabled={isAsking}
                  className="w-full resize-none text-sm text-slate-700 outline-none placeholder:text-slate-400"

                />
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    Answers based on your documents
                  </span>
                  <button
                    type="submit"
                    disabled={!question.trim() || isAsking}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send question"
                  >
                    <Icon name="send" size={15} />
                  </button>
                </div>
              </form>
              <p className="mt-3 text-center text-[10px] text-slate-400">
                AI can make mistakes. Always check important details.
              </p>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
