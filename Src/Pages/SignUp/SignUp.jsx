
import React, { useState } from "react";
import { Link } from "react-router-dom";
import FormField from "../../Components/FormField.jsx";
import PasswordInput from "../../Components/PasswordInput.jsx";
import "./SignUp.css";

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

        <Link to="/" className="register-brand">
          <span className="register-brand-icon">G</span>
          GIVEAWAY
        </Link>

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
          <Link to="/">
            <span className="register-brand-icon">G</span>
            GIVEAWAY
          </Link>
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
            <FormField id="accountType" label="Account Type" className="register-form-group">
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
            </FormField>

            {/* NAME FIELDS */}
            <div className="register-form-row">

              <FormField id="firstName" label="First Name" className="register-form-group">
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
              </FormField>

              <FormField id="lastName" label="Last Name" className="register-form-group">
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
              </FormField>

            </div>

            {/* EMAIL */}
            <FormField id="email" label="Email Address" className="register-form-group">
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
            </FormField>

            {/* PHONE */}
            <FormField id="phone" label="Phone Number" className="register-form-group">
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
            </FormField>

            {/* DATE OF BIRTH */}
            <FormField id="dateOfBirth" label="Date of Birth" className="register-form-group" hint="You must be at least 18 years old to register.">
              <input
                id="dateOfBirth"
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                autoComplete="bday"
                required
              />

            </FormField>

            {/* PASSWORD */}
            <FormField id="password" label="Create Password" className="register-form-group" hint="Use at least 8 characters. A longer, unique password is recommended.">
              <div className="register-password-wrapper">
                <PasswordInput id="password" name="password" value={formData.password} onChange={handleChange} visible={showPassword} onToggle={() => setShowPassword(!showPassword)} placeholder="Create a strong password" minLength={8} />
              </div>
            </FormField>

            {/* CONFIRM PASSWORD */}
            <FormField id="confirmPassword" label="Confirm Password" className="register-form-group">
              <div className="register-password-wrapper">
                <PasswordInput id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} visible={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} placeholder="Re-enter your password" />
              </div>
            </FormField>

            {/* TERMS */}
            <label className="register-terms">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <span>
                I agree to the{" "}
              <Link to="/terms">Terms and Conditions</Link>
                {" "}and{" "}
                <Link to="/privacy">Privacy Policy</Link>.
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
            <Link to="/login"> Sign In</Link>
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
          <Link to="/privacy">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms">Terms & Conditions</Link>
          <span>•</span>
          <Link to="/contact">Support</Link>
        </div>

      </div>

    </div>
  );
}

export default Register;
