
import React, { useState } from "react";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    accountType: "individual",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password.length < 8) {
      setMessage("Your password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Your passwords do not match.");
      setMessageType("error");
      return;
    }

    if (!agreeTerms) {
      setMessage("Please accept the Terms and Conditions to continue.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Your form is ready, but account registration has not been connected to the authentication system yet."
    );
    setMessageType("info");
  };

  return (
    <div className="register-page">

      {/* LEFT SIDE */}
      <div className="register-left">

        <a href="/" className="register-brand">
          <span className="register-brand-icon">G</span>
          GIVEAWAY
        </a>

        <div className="register-left-content">

          <span className="register-eyebrow">
            JOIN OUR COMMUNITY
          </span>

          <h1>
            A new beginning
            <span> starts with one step.</span>
          </h1>

          <p>
            Create your GIVEAWAY account and become part of a
            community built around kindness, support and
            meaningful opportunities.
          </p>

          <div className="register-benefits">

            <div>
              <span>✓</span>
              Create and manage your personal account
            </div>

            <div>
              <span>✓</span>
              Access available assistance opportunities
            </div>

            <div>
              <span>✓</span>
              Stay updated on platform activities
            </div>

            <div>
              <span>✓</span>
              Connect with a community of giving
            </div>

          </div>

        </div>

        <div className="register-left-footer">
          <p>Building connections. Encouraging kindness.</p>
          <span>© 2026 GIVEAWAY. All rights reserved.</span>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="register-right">

        <div className="register-mobile-brand">
          <a href="/">
            <span className="register-brand-icon">G</span>
            GIVEAWAY
          </a>
        </div>

        <div className="register-form-wrapper">

          <div className="register-heading">
            <span>CREATE YOUR ACCOUNT</span>
            <h2>Join GIVEAWAY</h2>
            <p>
              Fill in your details below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* ACCOUNT TYPE */}
            <div className="register-form-group">
              <label htmlFor="accountType">Account Type</label>

              <select
                id="accountType"
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                required
              >
                <option value="individual">Individual Account</option>
                <option value="organisation">Organisation Account</option>
                <option value="business">Business / Sponsor Account</option>
              </select>
            </div>

            {/* NAME FIELDS */}
            <div className="register-form-row">

              <div className="register-form-group">
                <label htmlFor="firstName">First Name</label>

                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="register-form-group">
                <label htmlFor="lastName">Last Name</label>

                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  required
                />
              </div>

            </div>

            {/* EMAIL */}
            <div className="register-form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            {/* PHONE */}
            <div className="register-form-group">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+234 800 000 0000"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                required
              />
            </div>

            {/* DATE OF BIRTH */}
            <div className="register-form-group">
              <label htmlFor="dateOfBirth">Date of Birth</label>

              <input
                id="dateOfBirth"
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                autoComplete="bday"
                required
              />

              <small>
                You must be at least 18 years old to register.
              </small>
            </div>

            {/* PASSWORD */}
            <div className="register-form-group">
              <label htmlFor="password">Create Password</label>

              <div className="register-password-wrapper">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

              <small>
                Use at least 8 characters. A longer, unique password is recommended.
              </small>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-form-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="register-password-wrapper">

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            {/* TERMS */}
            <label className="register-terms">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <span>
                I agree to the{" "}
                <a href="/terms">Terms and Conditions</a>
                {" "}and{" "}
                <a href="/privacy">Privacy Policy</a>.
              </span>
            </label>

            {/* MESSAGE */}
            {message && (
              <div
                className={`register-message ${messageType}`}
                role="alert"
              >
                {message}
              </div>
            )}

            {/* SUBMIT */}
            <button type="submit" className="register-submit">
              Create My Account
              <span>→</span>
            </button>

          </form>

          <div className="register-login">
            Already have an account?
            <a href="/login"> Sign In</a>
          </div>

          <div className="register-security">
            <span>🔐</span>
            <p>
              Keep your password private. GIVEAWAY will never
              ask you to disclose your password to another person.
            </p>
          </div>

        </div>

        <div className="register-bottom-links">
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

export default Register;
