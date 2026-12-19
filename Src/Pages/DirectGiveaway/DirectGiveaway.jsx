
import React, { useMemo, useState } from "react";
import "./DirectGiveaway.css";

const createRecipient = () => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  giveawayId: "",
  amount: ""
});

function DirectGiveaway() {
  const [recipients, setRecipients] = useState([createRecipient()]);
  const [currency, setCurrency] = useState("NGN");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [error, setError] = useState("");

  const currencySymbol = currency === "NGN" ? "₦" : "$";

  const total = useMemo(
    () =>
      recipients.reduce(
        (sum, recipient) => sum + (Number(recipient.amount) || 0),
        0
      ),
    [recipients]
  );

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2
    }).format(amount || 0);

  const updateRecipient = (id, field, value) => {
    setRecipients((current) =>
      current.map((recipient) =>
        recipient.id === id
          ? { ...recipient, [field]: value }
          : recipient
      )
    );
    setError("");
  };

  const addRecipient = () => {
    setRecipients((current) => [...current, createRecipient()]);
  };

  const removeRecipient = (id) => {
    setRecipients((current) =>
      current.length > 1
        ? current.filter((recipient) => recipient.id !== id)
        : current
    );
    setError("");
  };

  const validateForm = () => {
    if (!recipients.length) {
      setError("Add at least one recipient.");
      return false;
    }

    const incomplete = recipients.some(
      (recipient) =>
        !recipient.giveawayId.trim() ||
        !recipient.amount ||
        Number(recipient.amount) <= 0
    );

    if (incomplete) {
      setError("Enter a GIVEAWAY ID and a valid amount for every recipient.");
      return false;
    }

    const ids = recipients.map((recipient) =>
      recipient.giveawayId.trim().toUpperCase()
    );

    if (new Set(ids).size !== ids.length) {
      setError("A recipient GIVEAWAY ID has been entered more than once.");
      return false;
    }

    if (!agree) {
      setError("Please confirm that you have reviewed the giveaway details.");
      return false;
    }

    setError("");
    return true;
  };

  const reviewGiveaway = (event) => {
    event.preventDefault();

    if (validateForm()) {
      setShowReview(true);
    }
  };

  const continueToFunding = () => {
    setError(
      "Payment processing is not connected yet. Your giveaway has not been submitted or funded."
    );
  };

  return (
    <div className="dg-page">
      <header className="dg-header">
        <a href="/dashboard" className="dg-brand">
          <span className="dg-brand-mark">G</span>
          <span>
            <strong>GIVEAWAY</strong>
            <small>Give a Little. Change a Life.</small>
          </span>
        </a>

        <a href="/dashboard" className="dg-back-link">
          ← Back to Dashboard
        </a>
      </header>

      <main className="dg-main">
        <div className="dg-breadcrumb">
          <a href="/dashboard">Dashboard</a>
          <span>/</span>
          <span>Direct Giveaway</span>
        </div>

        <section className="dg-intro">
          <div>
            <span className="dg-eyebrow">GIVING SERVICES</span>
            <h1>Direct Giveaway</h1>
            <p>
              Send financial assistance directly to people using their
              unique GIVEAWAY IDs. You decide who receives the funds
              and how much each person gets.
            </p>
          </div>
          <div className="dg-intro-icon">↗</div>
        </section>

        <div className="dg-step-indicator">
          <div className={`dg-step ${!showReview ? "active" : "complete"}`}>
            <span>1</span>
            <div>
              <strong>Recipients & amounts</strong>
              <small>Choose who receives your giveaway</small>
            </div>
          </div>

          <div className="dg-step-line"></div>

          <div className={`dg-step ${showReview ? "active" : ""}`}>
            <span>2</span>
            <div>
              <strong>Review</strong>
              <small>Confirm your distribution details</small>
            </div>
          </div>

          <div className="dg-step-line"></div>

          <div className="dg-step">
            <span>3</span>
            <div>
              <strong>Funding</strong>
              <small>Secure payment and processing</small>
            </div>
          </div>
        </div>

        {!showReview ? (
          <form className="dg-layout" onSubmit={reviewGiveaway}>
            <section className="dg-form-card">
              <div className="dg-card-heading">
                <div>
                  <span className="dg-section-number">01</span>
                  <h2>Choose your recipients</h2>
                  <p>
                    Enter the GIVEAWAY ID of each person you want to support.
                  </p>
                </div>
                <span className="dg-recipient-count">
                  {recipients.length}{" "}
                  {recipients.length === 1 ? "recipient" : "recipients"}
                </span>
              </div>

              <div className="dg-recipient-list">
                {recipients.map((recipient, index) => (
                  <div className="dg-recipient-row" key={recipient.id}>
                    <div className="dg-recipient-heading">
                      <span className="dg-recipient-index">
                        Recipient {String(index + 1).padStart(2, "0")}
                      </span>

                      {recipients.length > 1 && (
                        <button
                          type="button"
                          className="dg-remove-button"
                          onClick={() => removeRecipient(recipient.id)}
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="dg-fields">
                      <label className="dg-field">
                        <span>GIVEAWAY ID</span>
                        <input
                          type="text"
                          placeholder="Enter recipient's GIVEAWAY ID"
                          value={recipient.giveawayId}
                          onChange={(event) =>
                            updateRecipient(
                              recipient.id,
                              "giveawayId",
                              event.target.value
                            )
                          }
                          autoComplete="off"
                          required
                        />
                        <small>
                          Use the exact ID provided by the recipient.
                        </small>
                      </label>

                      <label className="dg-field">
                        <span>AMOUNT TO GIVE</span>
                        <div className="dg-amount-input">
                          <span>{currencySymbol}</span>
                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Enter amount"
                            value={recipient.amount}
                            onChange={(event) =>
                              updateRecipient(
                                recipient.id,
                                "amount",
                                event.target.value
                              )
                            }
                            required
                          />
                        </div>
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="dg-add-recipient"
                onClick={addRecipient}
              >
                <span>＋</span> Add another recipient
              </button>

              <div className="dg-divider"></div>

              <div className="dg-extra-fields">
                <label className="dg-field">
                  <span>GIVEAWAY CURRENCY</span>
                  <select
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    <option value="NGN">Nigerian Naira (NGN)</option>
                    <option value="USD">US Dollar (USD)</option>
                  </select>
                  <small>
                    All recipients in this giveaway will use the same currency.
                  </small>
                </label>

                <label className="dg-field">
                  <span>PERSONAL MESSAGE (OPTIONAL)</span>
                  <textarea
                    rows="4"
                    maxLength="300"
                    placeholder="Write a short message for your recipients..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                  <small>{message.length}/300 characters</small>
                </label>
              </div>

              <label className="dg-confirm">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(event) => setAgree(event.target.checked)}
                />
                <span>
                  I have checked the recipient IDs and amounts and understand
                  that the distribution will only proceed after successful
                  payment and recipient verification.
                </span>
              </label>

              {error && (
                <div className="dg-error" role="alert">
                  {error}
                </div>
              )}

              <div className="dg-form-actions">
                <a href="/dashboard" className="dg-cancel-button">
                  Cancel
                </a>
                <button type="submit" className="dg-primary-button">
                  Review Giveaway <span>→</span>
                </button>
              </div>
            </section>

            <aside className="dg-summary-card">
              <span className="dg-summary-label">GIVEAWAY SUMMARY</span>
              <h2>Distribution overview</h2>

              <div className="dg-summary-line">
                <span>Number of recipients</span>
                <strong>{recipients.length}</strong>
              </div>

              <div className="dg-summary-line">
                <span>Currency</span>
                <strong>{currency}</strong>
              </div>

              <div className="dg-summary-total">
                <span>Total giveaway amount</span>
                <strong>{formatMoney(total)}</strong>
              </div>

              <div className="dg-summary-note">
                <span>i</span>
                <p>
                  This is your calculated distribution total. No funds have
                  been collected or transferred at this stage.
                </p>
              </div>

              <div className="dg-summary-security">
                <span>♢</span>
                <div>
                  <strong>Secure distribution</strong>
                  <p>
                    Recipient verification and payment confirmation must
                    be completed before funds are released.
                  </p>
                </div>
              </div>
            </aside>
          </form>
        ) : (
          <section className="dg-review-card">
            <div className="dg-review-heading">
              <span className="dg-section-number">02</span>
              <h2>Review your Direct Giveaway</h2>
              <p>
                Carefully check the details below before proceeding.
              </p>
            </div>

            <div className="dg-review-total">
              <span>Total distribution amount</span>
              <strong>{formatMoney(total)}</strong>
              <small>
                Across {recipients.length}{" "}
                {recipients.length === 1 ? "recipient" : "recipients"}
              </small>
            </div>

            <div className="dg-review-table-wrap">
              <table className="dg-review-table">
                <thead>
                  <tr>
                    <th>Recipient</th>
                    <th>GIVEAWAY ID</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recipients.map((recipient, index) => (
                    <tr key={recipient.id}>
                      <td>Recipient {index + 1}</td>
                      <td>{recipient.giveawayId.trim().toUpperCase()}</td>
                      <td>{formatMoney(Number(recipient.amount))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {message.trim() && (
              <div className="dg-message-review">
                <strong>Personal message</strong>
                <p>{message}</p>
              </div>
            )}

            <div className="dg-review-notice">
              <strong>Before you proceed</strong>
              <p>
                The recipient IDs must be checked against registered
                GIVEAWAY accounts. This review screen does not verify
                identities, collect payment or transfer funds.
              </p>
            </div>

            {error && (
              <div className="dg-error" role="alert">
                {error}
              </div>
            )}

            <div className="dg-form-actions">
              <button
                type="button"
                className="dg-cancel-button"
                onClick={() => {
                  setShowReview(false);
                  setError("");
                }}
              >
                ← Edit details
              </button>

              <button
                type="button"
                className="dg-primary-button"
                onClick={continueToFunding}
              >
                Continue to Funding <span>→</span>
              </button>
            </div>
          </section>
        )}

        <footer className="dg-footer">
          <span>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</span>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/help-support">Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default DirectGiveaway;
