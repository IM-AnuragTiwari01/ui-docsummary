import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function Dashboard() {
  const [file, setFile] = useState(null);
  const [uploadedDoc, setUploadedDoc] = useState(null);
  const [loadingStep, setLoadingStep] = useState("");
  const [summary, setSummary] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jdResult, setJdResult] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setUploadedDoc(null);
    setSummary("");
    setJdResult("");
    setError("");
  };

  const handleUploadAndSummarize = async (e) => {
    e.preventDefault();
    if (!file) return;

    setError("");
    setSummary("");
    setJdResult("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Step 1: Upload File to /upload/upload-file
      setLoadingStep("Uploading PDF to server...");
      const uploadRes = await api.post("/upload/upload-file", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const docData = uploadRes.data;
      setUploadedDoc(docData);

      // Step 2: Summarize using stored_path via /extract/summarize
      setLoadingStep("Generating AI Summary...");
      const sumRes = await api.post("/extract/summarize", {
        stored_path: docData.stored_path
      });
      setSummary(sumRes.data.summary);
    } catch (err) {
      setError(err.response?.data?.detail || "Error uploading or summarizing the document. Make sure you are logged in and uploading a valid PDF.");
    } finally {
      setLoadingStep("");
    }
  };

  const handleJdMatch = async (e) => {
    e.preventDefault();
    if (!uploadedDoc || !jobDescription.trim()) return;

    setError("");
    setLoadingStep("Matching resume with Job Description...");
    try {
      const res = await api.post("/extract/job-description/assist", {
        stored_path: uploadedDoc.stored_path,
        job_description: jobDescription
      });
      setJdResult(res.data.summary);
    } catch (err) {
      setError(err.response?.data?.detail || "Error matching job description.");
    } finally {
      setLoadingStep("");
    }
  };

  if (!token) {
    return (
      <div className="text-center mt-4 mt-md-5">
        <div className="clay-card p-4 p-sm-5 mx-auto" style={{ maxWidth: "560px" }}>
          <div className="clay-icon-bubble clay-bubble-primary mx-auto">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M9 15l2 2 4-4" />
            </svg>
          </div>
          <div className="mb-2">
            <span className="clay-chip">AI PDF Workspace</span>
          </div>
          <h2 className="fw-bold mb-3">Welcome to DocSummary AI</h2>
          <p className="clay-muted mb-4">
            Please log in or create an account to upload PDFs, generate AI summaries, and match resumes with job descriptions.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/login" className="clay-btn clay-btn-primary px-4">Login</Link>
            <Link to="/registration" className="clay-btn clay-btn-secondary px-4">Register</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="clay-card p-4 p-sm-5 mb-4">
          <div className="text-center mb-4">
            <div className="clay-icon-bubble clay-bubble-mint mx-auto">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <h2 className="mb-2 fw-bold">AI Document Summarizer</h2>
            <p className="clay-muted mb-0">
              Upload a PDF document to store it in your library and generate an instant AI summary.
            </p>
          </div>

          <form onSubmit={handleUploadAndSummarize} className="mx-auto" style={{ maxWidth: "520px" }}>
            <div className="mb-3">
              <label className="clay-file-zone">
                <input type="file" onChange={handleFileChange} accept=".pdf" required />
                <div className="clay-icon-bubble-sm clay-bubble-lavender mb-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <span className="fw-bold" style={{ color: "var(--clay-ink)" }}>
                  {file ? "Change PDF File" : "Click or Drop your PDF here"}
                </span>
                <span className="small clay-muted mt-1">Supports .pdf documents</span>
                {file && (
                  <span className="clay-file-pill">
                    <span>📄</span>
                    <span className="text-truncate" style={{ maxWidth: "280px" }}>{file.name}</span>
                  </span>
                )}
              </label>
            </div>

            <button
              type="submit"
              className="clay-btn clay-btn-success clay-btn-lg w-100"
              disabled={!!loadingStep}
            >
              {loadingStep && <span className="clay-spinner" aria-hidden="true" />}
              <span>{loadingStep ? loadingStep : "Upload & Summarize PDF"}</span>
            </button>
          </form>

          {error && <div className="clay-alert clay-alert-danger mt-4">{error}</div>}

          {summary && (
            <div className="mt-5">
              <div className="clay-card-soft p-3 p-sm-4">
                <div className="clay-card-header-bar clay-header-mint mb-3">
                  <span className="text-truncate">AI Summary — {uploadedDoc?.original_name}</span>
                </div>
                <div className="clay-output-box">{summary}</div>
              </div>
            </div>
          )}
        </div>

        {uploadedDoc && (
          <div className="clay-card p-4 p-sm-5">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="clay-icon-bubble-sm clay-bubble-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <div>
                <h4 className="fw-bold mb-0">Job Description Skill Matcher</h4>
                <p className="clay-muted small mb-0">
                  Compare your uploaded PDF (<strong>{uploadedDoc.original_name}</strong>) against a Job Description.
                </p>
              </div>
            </div>

            <form onSubmit={handleJdMatch}>
              <div className="mb-3">
                <textarea
                  className="clay-textarea"
                  rows="4"
                  placeholder="Paste the Job Description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="clay-btn clay-btn-primary" disabled={!!loadingStep}>
                {loadingStep === "Matching resume with Job Description..." && (
                  <span className="clay-spinner" aria-hidden="true" />
                )}
                <span>
                  {loadingStep === "Matching resume with Job Description..." ? "Analyzing Match..." : "Match Skills with JD"}
                </span>
              </button>
            </form>

            {jdResult && (
              <div className="clay-card-soft p-3 p-sm-4 mt-4">
                <div className="clay-card-header-bar clay-header-indigo mb-3">
                  <span>JD Skill Match Analysis</span>
                </div>
                <div className="clay-output-box">{jdResult}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
