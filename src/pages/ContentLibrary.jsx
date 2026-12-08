import { useState, useEffect } from 'react';
import api from '../api';

function ContentLibrary() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [activeDoc, setActiveDoc] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState("");
  const [jobDesc, setJobDesc] = useState("");

  useEffect(() => {
    fetchLibrary();
  }, []);

  const fetchLibrary = async () => {
    try {
      const response = await api.get("/upload/my-files");
      setDocuments(response.data || []);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not fetch your uploaded files. Please make sure you are logged in.");
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async (doc) => {
    setActiveDoc(doc);
    setAiOutput("");
    setActionLoading(true);
    try {
      const res = await api.post("/extract/summarize", {
        stored_path: doc.stored_path
      });
      setAiOutput(res.data.summary);
    } catch (err) {
      setAiOutput("Error generating summary: " + (err.response?.data?.detail || err.message));
    } finally {
      setActionLoading(false);
    }
  };

  const handleJdAssist = async (e) => {
    e.preventDefault();
    if (!activeDoc || !jobDesc.trim()) return;
    setActionLoading(true);
    setAiOutput("");
    try {
      const res = await api.post("/extract/job-description/assist", {
        stored_path: activeDoc.stored_path,
        job_description: jobDesc
      });
      setAiOutput(res.data.summary);
    } catch (err) {
      setAiOutput("Error analyzing job description: " + (err.response?.data?.detail || err.message));
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <h2 className="mb-1 fw-bold">My Uploaded Files</h2>
          <p className="clay-muted small mb-0">Select any PDF to generate a fresh summary or run a JD skill match.</p>
        </div>
        {!loading && (
          <span className="clay-chip">
            {documents.length} {documents.length === 1 ? "Document" : "Documents"}
          </span>
        )}
      </div>

      {error && <div className="clay-alert clay-alert-danger mb-4">{error}</div>}

      {loading ? (
        <div className="clay-card p-5 text-center">
          <div className="clay-spinner clay-spinner-lg mx-auto mb-3" role="status" />
          <p className="clay-muted mb-0 fw-semibold">Loading your document library...</p>
        </div>
      ) : documents.length === 0 ? (
        <div className="clay-card p-5 text-center">
          <div className="clay-icon-bubble clay-bubble-lavender mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
              <polyline points="13 2 13 9 20 9" />
            </svg>
          </div>
          <h5 className="fw-bold mb-2">No uploaded files found</h5>
          <p className="clay-muted mb-0">Go to Upload &amp; Summarize to add your first PDF!</p>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <div className="d-flex flex-column gap-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className={`clay-doc-item ${activeDoc?.id === doc.id ? 'is-active' : ''}`}
                >
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <div className="clay-icon-bubble-sm clay-bubble-lavender">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-grow-1">
                      <h6 className="mb-1 fw-bold text-truncate">{doc.original_name}</h6>
                      <small className="clay-muted">
                        {doc.created_at ? new Date(doc.created_at).toLocaleDateString() : ""}
                      </small>
                    </div>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className="clay-btn clay-btn-success clay-btn-sm"
                      onClick={() => handleSummarize(doc)}
                    >
                      Summarize
                    </button>
                    <button
                      className="clay-btn clay-btn-secondary clay-btn-sm"
                      onClick={() => { setActiveDoc(doc); setAiOutput(""); }}
                    >
                      Match JD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-7">
            {activeDoc ? (
              <div className="clay-card p-3 p-sm-4">
                <div className="clay-card-header-bar clay-header-slate mb-4">
                  <span className="text-truncate">Selected: {activeDoc.original_name}</span>
                </div>

                <div className="px-1">
                  <form onSubmit={handleJdAssist} className="mb-4">
                    <label className="clay-label">Compare with Job Description</label>
                    <textarea
                      className="clay-textarea mb-3"
                      rows="3"
                      placeholder="Paste Job Description to match skills with this file..."
                      value={jobDesc}
                      onChange={(e) => setJobDesc(e.target.value)}
                      required
                    ></textarea>
                    <button
                      type="submit"
                      className="clay-btn clay-btn-primary clay-btn-sm"
                      disabled={actionLoading}
                    >
                      {actionLoading && <span className="clay-spinner" aria-hidden="true" />}
                      <span>Run JD Skill Match</span>
                    </button>
                  </form>

                  {actionLoading && (
                    <div className="text-center my-4 py-3">
                      <div className="clay-spinner clay-spinner-lg mx-auto" role="status" />
                      <p className="mt-3 clay-muted small fw-semibold mb-0">AI is analyzing your document...</p>
                    </div>
                  )}

                  {aiOutput && (
                    <div className="clay-output-box">{aiOutput}</div>
                  )}
                </div>
              </div>
            ) : (
              <div className="clay-card p-5 text-center">
                <div className="clay-icon-bubble clay-bubble-lavender mx-auto">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h5 className="fw-bold mb-2">Ready for AI Analysis</h5>
                <p className="clay-muted mb-0">
                  Select &ldquo;Summarize&rdquo; or &ldquo;Match JD&rdquo; on any file from the left to view AI results here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ContentLibrary;
