import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

function UserRegistration() {
  const [formData, setFormData] = useState({ name: "", username: "", email: "", password: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setLoading(true);
    try {
      await api.post("/user/register-user", formData);
      setMessage({ type: "success", text: "Registration successful! Redirecting to login..." });
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMessage({ type: "danger", text: error.response?.data?.detail || "Registration failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center mt-3 mt-md-4">
      <div className="col-12 col-md-7 col-lg-5">
        <div className="clay-card p-4 p-sm-5">
          <div className="text-center mb-4">
            <div className="clay-icon-bubble clay-bubble-mint mx-auto">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
            <h3 className="fw-bold mb-1">Create Account</h3>
            <p className="clay-muted small mb-0">Start summarizing PDFs and matching JDs in seconds</p>
          </div>

          {message.text && (
            <div className={`clay-alert clay-alert-${message.type} mb-3`}>{message.text}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="clay-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="clay-input"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="clay-label">Username</label>
              <input
                type="text"
                name="username"
                className="clay-input"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="clay-label">Email</label>
              <input
                type="email"
                name="email"
                className="clay-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-4">
              <label className="clay-label">Password</label>
              <input
                type="password"
                name="password"
                className="clay-input"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="clay-btn clay-btn-primary clay-btn-lg w-100 mb-3" disabled={loading}>
              {loading && <span className="clay-spinner" aria-hidden="true" />}
              <span>{loading ? "Registering..." : "Register"}</span>
            </button>
            <div className="text-center small">
              <span className="clay-muted">Already have an account? </span>
              <Link to="/login" className="clay-link">Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
export default UserRegistration;
