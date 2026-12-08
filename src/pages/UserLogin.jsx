import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

function UserLogin() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setLoading(true);
        try {
            const response = await api.post("/user/login-user", formData);
            const token = response.data.token || response.data.access_token;
            if (token) {
                localStorage.setItem("token", token);
                navigate("/");
            } else {
                setErrorMessage("Login succeeded, but no token was returned.");
            }
        } catch (error) {
            setErrorMessage(error.response?.data?.detail || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center mt-4 mt-md-5">
            <div className="col-12 col-md-7 col-lg-5">
                <div className="clay-card p-4 p-sm-5">
                    <div className="text-center mb-4">
                        <div className="clay-icon-bubble clay-bubble-primary mx-auto">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                        </div>
                        <h3 className="fw-bold mb-1">Welcome Back</h3>
                        <p className="clay-muted small mb-0">Sign in to access your DocSummary AI workspace</p>
                    </div>

                    {errorMessage && <div className="clay-alert clay-alert-danger mb-3">{errorMessage}</div>}

                    <form onSubmit={handleFormSubmit}>
                        <div className="mb-3">
                            <label className="clay-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="clay-input"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="clay-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="clay-input"
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                        <button type="submit" className="clay-btn clay-btn-primary clay-btn-lg w-100 mb-3" disabled={loading}>
                            {loading && <span className="clay-spinner" aria-hidden="true" />}
                            <span>{loading ? "Logging in..." : "Login"}</span>
                        </button>
                        <div className="text-center small">
                            <span className="clay-muted">Don't have an account? </span>
                            <Link to="/registration" className="clay-link">Register</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default UserLogin;
