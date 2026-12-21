
import React, { useState } from "react";
import "./AdminLogin.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberEmail, setRememberEmail] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your administrator email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // Authentication must be connected to the selected backend.
    setTimeout(() => {
      setLoading(false);
      setError(
        "Admin authentication is not connected yet. Please configure the backend before signing in."
      );
    }, 500);
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-background-shape shape-one"></div>
      <div className="admin-login-background-shape shape-two"></div>

      <section className="admin-login-card">
        <div className="admin-login-brand">
          <div className="admin-brand-icon">G</div>
          <div>
            <h1>GIVEAWAY</h1>
            <span>ADMINISTRATION PORTAL</span>
          </div>
        </div>

        <div className="admin-login-heading">
          <div className="admin-lock-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              <path d="M12 14v3" />
            </svg>
          </div>

          <h2>Administrator Login</h2>
          <p>
            Sign in with your authorised administrator
            credentials to access the control panel.
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label htmlFor="admin-email">Administrator Email</label>
            <div className="admin-input-wrapper">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <input
                id="admin-email"
                type="email"
                placeholder="Enter administrator email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-password">Password</label>
            <div className="admin-input-wrapper">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="admin-show-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9 7-.2 1.1-1 2.2-2 3.2" />
                    <path d="M6.2 6.2C4.3 7.4 3.3 9.3 3 12c.5 2.5 4 7 9 7 1.1 0 2.1-.2 3-.6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="admin-login-options">
            <label className="admin-remember">
              <input
                type="checkbox"
                checked={rememberEmail}
                onChange={(e) => setRememberEmail(e.target.checked)}
              />
              <span>Remember email</span>
            </label>

            <span className="admin-secure-label">
              <span></span>
              Secure access
            </span>
          </div>

          {error && (
            <div className="admin-login-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Checking..." : "Sign In to Dashboard"}
            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="admin-login-security">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <p>Restricted access. Authorised administrators only.</p>
        </div>

        <footer className="admin-login-footer">
          © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
