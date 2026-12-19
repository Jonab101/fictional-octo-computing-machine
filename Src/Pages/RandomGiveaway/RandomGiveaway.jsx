
import React, { useMemo, useState } from "react";
import "./RandomGiveaway.css";

function RandomGiveaway() {
  const [totalAmount, setTotalAmount] = useState("");
  const [recipientCount, setRecipientCount] = useState("10");
  const [currency, setCurrency] = useState("NGN");
  const [message, setMessage] = useState("");
  const [eligibility, setEligibility] = useState("all-eligible");
  const [agree, setAgree] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [error, setError] = useState("");

  const amount = Number(totalAmount) || 0;
  const count = Number(recipientCount) || 0;
  const perRecipient = count > 0 ? amount / count : 0;

  const currencySymbol = currency === "NGN" ? "₦" : "$";

  const formatMoney = (value) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value || 0);

  const validate = () => {
    if (!totalAmount || amount <= 0) {
      setError("Enter a valid total giveaway amount.");
      return false;
    }

    if (!Number.isInteger(count) || count < 2) {
      setError("Choose at least 2 recipients for a random giveaway.");
      return false;
    }

    if (perRecipient <= 0) {
      setError("The amount per recipient must be greater than zero.");
      return false;
    }

    if (!agree) {
      setError("Please confirm that you understand the random giveaway rules.");
      return false;
    }

    setError("");
    return true;
  };

  const handleReview = (event) => {
    event.preventDefault();

    if (validate()) {
      setShowReview(true);
    }
  };

  const handleFunding = () => {
    setError(
      "Random giveaway processing is not active yet. Compliance approval, secure server-side draw functionality and payment integration must be connected before funding or selection can begin."
    );
  };

  return (
    <div className="rg-page">
      <header className="rg-header">
        <a href="/dashboard" className="rg-brand">
          <span className="rg-brand-mark">G</span>
          <span>
            <strong>GIVEAWAY</strong>
            <small>Give a Little. Change a Life.</small>
          </span>
        </a>

        <a href="/dashboard" className="rg-back-link">
          ← Back to Dashboard
        </a>
      </header>

      <main className="rg-main">
        <div className="rg-breadcrumb">
          <a href="/dashboard">Dashboard</a>
          <span>/</span>
          <span>Random Giveaway</span>
        </div>

        <section className="rg-intro">
          <div>
            <span className="rg-eyebrow">GIVING SERVICES</span>
            <h1>Random Giveaway</h1>
            <p>
              Fund a giveaway and let the platform randomly select eligible
              registered users to receive financial assistance. You decide
              the total amount and how many people should benefit.
            </p>
          </div>

          <div className="rg-intro-icon">✳</div>
        </section>

        <section className="rg-notice">
          <span className="rg-notice-icon">i</span>
          <div>
            <strong>Fairness and eligibility</strong>
            <p>
              Recipients must meet the published eligibility rules. Selection
              must be performed by the secure platform backend and recorded
              for audit purposes. No recipient is guaranteed selection.
            </p>
          </div>
        </section>

        <div className="rg-steps">
          <div className={`rg-step ${!showReview ? "active" : "complete"}`}>
            <span>1</span>
            <div>
              <strong>Set up giveaway</strong>
              <small>Amount and recipients</small>
            </div>
          </div>

          <div className="rg-step-line"></div>

          <div className={`rg-step ${showReview ? "active" : ""}`}>
            <span>2</span>
            <div>
              <strong>Review details</strong>
              <small>Confirm your giveaway</small>
            </div>
          </div>

          <div className="rg-step-line"></div>

          <div className="rg-step">
            <span>3</span>
            <div>
              <strong>Funding and draw</strong>
              <small>Secure processing</small>
            </div>
          </div>
        </div>

        {!showReview ? (
          <form className="rg-layout" onSubmit={handleReview}>
            <section className="rg-form-card">
              <div className="rg-card-heading">
                <div>
                  <span className="rg-section-number">01</span>
                  <h2>Set up your random giveaway</h2>
                  <p>
                    Choose how much you want to distribute and how many
                    eligible people should receive it.
                  </p>
                </div>
              </div>

              <div className="rg-fields">
                <label className="rg-field">
                  <span>TOTAL GIVEAWAY AMOUNT</span>
                  <div className="rg-money-input">
                    <span>{currencySymbol}</span>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Enter total amount"
                      value={totalAmount}
                      onChange={(event) => {
                        setTotalAmount(event.target.value);
                        setError("");
                      }}
                      required
                    />
                  </div>
                  <small>
                    This is the total amount intended for all selected
                    recipients.
                  </small>
                </label>

                <label className="rg-field">
                  <span>NUMBER OF RECIPIENTS</span>
                  <input
                    type="number"
                    min="2"
                    step="1"
                    placeholder="e.g. 20"
                    value={recipientCount}
                    onChange={(event) => {
                      setRecipientCount(event.target.value);
                      setError("");
                    }}
                    required
                  />
                  <small>
                    Enter how many eligible users should be selected.
                  </small>
                </label>

                <label className="rg-field">
                  <span>GIVEAWAY CURRENCY</span>
                  <select
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    <option value="NGN">Nigerian Naira (NGN)</option>
                    <option value="USD">US Dollar (USD)</option>
                  </select>
                  <small>
                    All recipients in this giveaway will receive the same
                    currency allocation.
                  </small>
                </label>

                <label className="rg-field">
                  <span>RECIPIENT ELIGIBILITY POOL</span>
                  <select
                    value={eligibility}
                    onChange={(event) => setEligibility(event.target.value)}
                  >
                    <option value="all-eligible">
                      All eligible verified users
                    </option>
                  </select>
                  <small>
                    Only accounts meeting the platform's published eligibility
                    requirements can enter the selection pool.
                  </small>
                </label>

                <label className="rg-field rg-full-field">
                  <span>MESSAGE TO RECIPIENTS (OPTIONAL)</span>
                  <textarea
                    rows="4"
                    maxLength="300"
                    placeholder="Write a message to the people who may receive this giveaway..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                  <small>{message.length}/300 characters</small>
                </label>
              </div>

              <div className="rg-allocation-preview">
                <div>
                  <span>ESTIMATED AMOUNT PER RECIPIENT</span>
                  <strong>{formatMoney(perRecipient)}</strong>
                  <small>
                    Based on equal distribution among {count || 0} recipients.
                  </small>
                </div>
                <span className="rg-preview-icon">÷</span>
              </div>

              <label className="rg-confirm">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(event) => {
                    setAgree(event.target.checked);
                    setError("");
                  }}
                />
                <span>
                  I understand that recipient selection is random, subject
                  to eligibility and applicable approvals, and that no
                  individual is guaranteed to receive funds.
                </span>
              </label>

              {error && (
                <div className="rg-error" role="alert">
                  {error}
                </div>
              )}

              <div className="rg-actions">
                <a href="/dashboard" className="rg-cancel">
                  Cancel
                </a>
                <button type="submit" className="rg-primary">
                  Review Giveaway <span>→</span>
                </button>
              </div>
            </section>

            <aside className="rg-summary">
              <span className="rg-summary-label">GIVEAWAY SUMMARY</span>
              <h2>Your distribution plan</h2>

              <div className="rg-summary-row">
                <span>Total giveaway amount</span>
                <strong>{formatMoney(amount)}</strong>
              </div>

              <div className="rg-summary-row">
                <span>Number of recipients</span>
                <strong>{count || 0}</strong>
              </div>

              <div className="rg-summary-row">
                <span>Distribution method</span>
                <strong>Equal allocation</strong>
              </div>

              <div className="rg-summary-total">
                <span>Each recipient receives</span>
                <strong>{formatMoney(perRecipient)}</strong>
              </div>

              <div className="rg-summary-info">
                <span>i</span>
                <p>
                  This is a planning estimate only. No money has been
                  collected, no recipients have been selected and no
                  allocations have been made.
                </p>
              </div>

              <div className="rg-summary-security">
                <span>♢</span>
                <div>
                  <strong>Transparent selection</strong>
                  <p>
                    A real draw must use secure server-side selection and
                    retain an auditable selection record.
                  </p>
                </div>
              </div>
            </aside>
          </form>
        ) : (
          <section className="rg-review-card">
            <div className="rg-card-heading">
              <span className="rg-section-number">02</span>
              <h2>Review your Random Giveaway</h2>
              <p>
                Check the distribution details before moving to the funding
                and approval stage.
              </p>
            </div>

            <div className="rg-review-total">
              <span>Total giveaway amount</span>
              <strong>{formatMoney(amount)}</strong>
              <small>Planned distribution amount</small>
            </div>

            <div className="rg-review-grid">
              <div>
                <span>Number of recipients</span>
                <strong>{count}</strong>
              </div>
              <div>
                <span>Amount per recipient</span>
                <strong>{formatMoney(perRecipient)}</strong>
              </div>
              <div>
                <span>Currency</span>
                <strong>{currency}</strong>
              </div>
              <div>
                <span>Selection method</span>
                <strong>Random selection</strong>
              </div>
              <div>
                <span>Eligibility pool</span>
                <strong>Eligible verified users</strong>
              </div>
              <div>
                <span>Allocation method</span>
                <strong>Equal distribution</strong>
              </div>
            </div>

            {message.trim() && (
              <div className="rg-message-review">
                <strong>Message to recipients</strong>
                <p>{message}</p>
              </div>
            )}

            <div className="rg-legal-notice">
              <strong>Approval and processing requirements</strong>
              <p>
                Random giveaways must be reviewed against applicable
                promotional, lottery and gaming rules before launch.
                Funding, recipient selection and distribution cannot begin
                until the required approvals and platform services are in
                place.
              </p>
            </div>

            {error && (
              <div className="rg-error" role="alert">
                {error}
              </div>
            )}

            <div className="rg-actions">
              <button
                type="button"
                className="rg-cancel"
                onClick={() => {
                  setShowReview(false);
                  setError("");
                }}
              >
                ← Edit Details
              </button>

              <button
                type="button"
                className="rg-primary"
                onClick={handleFunding}
              >
                Continue to Funding <span>→</span>
              </button>
            </div>
          </section>
        )}

        <footer className="rg-footer">
          <span>
            © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
          </span>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/help-support">Help & Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default RandomGiveaway;
