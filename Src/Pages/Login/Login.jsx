
import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    if (!identifier.trim() || !password) {
      setMessage("Please enter your email/phone number and password.");
      return;
    }

    // Authentication will be connected when the backend is ready.
    setMessage(
      "Login authentication is not connected yet. Please try again after account services are configured."
    );
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="login-brand">
          <a href="/" className="login-logo">
            <span className="login-logo-icon">G</span>
            <span>GIVEAWAY</span>
          </a>
        </div>

        <div className="login-welcome">
          <span className="login-small-label">WELCOME BACK</span>

          <h1>
            Every act of kindness
            <span> starts with connection.</span>
          </h1>

          <p>
            Sign in to your GIVEAWAY account to manage your profile,
            follow assistance requests and access the services
            available to you.
          </p>

          <div className="login-benefits">
            <div>
              <span className="login-check">✓</span>
              Access your account securely
            </div>

            <div>
              <span className="login-check">✓</span>
              Manage your personal information
            </div>

            <div>
              <span className="login-check">✓</span>
              Stay connected with GIVEAWAY
            </div>
          </div>
        </div>

        <div className="login-left-footer">
          <p>Bringing kindness and opportunities closer.</p>
          <span>© 2026 GIVEAWAY. All rights reserved.</span>
        </div>
      </div>

      <div className="login-right">

        <div className="login-mobile-logo">
          <a href="/">
            <span className="login-logo-icon">G</span>
            GIVEAWAY
          </a>
        </div>

        <div className="login-form-wrapper">

          <div className="login-heading">
            <span>ACCOUNT ACCESS</span>
            <h2>Welcome Back!</h2>
            <p>Enter your details to sign in to your account.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="login-form-group">
              <label htmlFor="login-identifier">
                Email Address or Phone Number
              </label>

              <div className="login-input-box">
                <span className="login-input-icon">✉</span>

                <input
                  id="login-identifier"
                  type="text"
                  placeholder="Enter your email or phone number"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <div className="login-password-label">
                <label htmlFor="login-password">Password</label>

                <a href="/forgot-password">
                  Forgot Password?
                </a>
              </div>

              <div className="login-input-box">
                <span className="login-input-icon">🔒</span>

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
            </div>

            {message && (
              <div className="login-message" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="login-submit-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              <span>→</span>
            </button>

          </form>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="login-google-button"
            onClick={() =>
              setMessage("Google sign-in will be available after authentication is configured.")
            }
          >
            <span className="login-google-icon">G</span>
            Continue with Google
          </button>

          <div className="login-register">
            Don't have an account?
            <a href="/register"> Create an Account</a>
          </div>

          <div className="login-security">
            <span>🔐</span>
            <p>
              Your account information should be kept private.
              Never share your password or verification codes
              with anyone.
            </p>
          </div>

        </div>

        <div className="login-bottom-links">
          <a href="/privacy">Privacy Policy</a>
          <span>•</span>
          <a href="/terms">Terms & Conditions</a>
          <span>•</span>
          <a href="/contact">Support</a>
        </div>

      </div>
    </div>
  );
}

export default Login;
