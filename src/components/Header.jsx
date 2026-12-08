import { Link, useNavigate, useLocation } from 'react-router-dom'

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="clay-navbar-wrap">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light clay-navbar">
          <Link className="clay-brand" to="/">
            <span className="clay-brand-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </span>
            <span>DocSummary AI</span>
          </Link>

          <button
            className="navbar-toggler clay-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto ms-lg-3 gap-1">
              <li className="nav-item">
                <Link
                  className={`nav-link clay-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                  to="/"
                >
                  Upload &amp; Summarize
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link clay-nav-link ${location.pathname === '/library' ? 'active' : ''}`}
                  to="/library"
                >
                  My Files &amp; JD Match
                </Link>
              </li>
            </ul>

            <div className="d-flex gap-2 mt-2 mt-lg-0">
              {!token ? (
                <>
                  <Link to="/login" className="clay-btn clay-btn-secondary clay-btn-sm">
                    Login
                  </Link>
                  <Link to="/registration" className="clay-btn clay-btn-primary clay-btn-sm">
                    Register
                  </Link>
                </>
              ) : (
                <button onClick={handleLogout} className="clay-btn clay-btn-danger clay-btn-sm">
                  Logout
                </button>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header;
