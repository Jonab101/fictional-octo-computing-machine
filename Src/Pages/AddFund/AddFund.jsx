
import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./AddFunds.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const formatNaira = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

export default function AddFunds() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      if (active) setUserEmail(data?.user?.email || "");
    }

    async function verifyReturnedPayment() {
      const params = new URLSearchParams(window.location.search);
      const reference = params.get("reference");

      if (!reference) return;

      setLoading(true);
      setMessage("Confirming your payment securely...");
      setMessageType("info");

      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const token = sessionData?.session?.access_token;

        if (!token) throw new Error("Please sign in again to verify this payment.");

        const response = await fetch("/api/paystack/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ reference }),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Payment verification failed.");

        setMessage(
          result.credited
            ? `Payment confirmed. ${formatNaira(result.amount)} has been added to your available balance.`
            : result.message || "Payment is not yet confirmed. Please check again shortly."
        );
        setMessageType(result.credited ? "success" : "info");

        window.history.replaceState({}, document.title, "/add-funds");
      } catch (error) {
        setMessage(error.message || "Unable to verify payment. Please try again.");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    }

    loadUser();
    verifyReturnedPayment();

    return () => {
      active = false;
    };
  }, []);

  async function handlePayment(event) {
    event.preventDefault();
    setMessage("");

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      setMessage("The minimum amount is ₦100.");
      setMessageType("error");
      return;
    }

    if (numericAmount > 5000000) {
      setMessage("The maximum amount per funding request is ₦5,000,000.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;

      if (!token) throw new Error("Please sign in to continue.");

      const response = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: numericAmount }),
      });

      const result = await response.json();

      if (!response.ok || !result.authorization_url) {
        throw new Error(result.message || "Unable to start payment.");
      }

      window.location.href = result.authorization_url;
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
      setMessageType("error");
      setLoading(false);
    }
  }

  return (
    <main className="add-funds-page">
      <div className="add-funds-container">
        <a href="/dashboard" className="add-funds-back">← Back to dashboard</a>

        <div className="add-funds-heading">
          <div className="add-funds-icon">₦</div>
          <p className="add-funds-eyebrow">YOUR GIVEAWAY ACCOUNT</p>
          <h1>Add Funds</h1>
          <p>
            Add money to your account through Paystack. Your payment will be
            verified before your balance is updated.
          </p>
        </div>

        <section className="add-funds-card">
          <div className="add-funds-card-top">
            <div>
              <span className="add-funds-label">Payment currency</span>
              <strong>NGN — Nigerian Naira</strong>
            </div>
            <span className="add-funds-secure">Secure payment</span>
          </div>

          <form onSubmit={handlePayment}>
            <label htmlFor="fund-email">Account email</label>
            <input
              id="fund-email"
              type="email"
              value={userEmail}
              readOnly
              placeholder="Your registered email"
            />

            <label htmlFor="fund-amount">Amount to add</label>
            <div className="add-funds-amount-input">
              <span>₦</span>
              <input
                id="fund-amount"
                type="number"
                min="100"
                max="5000000"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />
            </div>

            <div className="add-funds-presets">
              {[1000, 5000, 10000, 20000, 50000].map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setAmount(String(value))}
                  className={Number(amount) === value ? "selected" : ""}
                >
                  ₦{value.toLocaleString("en-NG")}
                </button>
              ))}
            </div>

            <div className="add-funds-summary">
              <span>Amount to pay</span>
              <strong>{formatNaira(amount || 0)}</strong>
            </div>

            {message && (
              <div className={`add-funds-message ${messageType}`} role="status">
                {message}
              </div>
            )}

            <button className="add-funds-submit" type="submit" disabled={loading}>
              {loading ? "Please wait..." : "Continue to Paystack"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="add-funds-payment-note">
            <span>🔒</span>
            <p>
              Your card or bank payment details are handled by Paystack.
              GIVEAWAY does not collect or store your card PIN.
            </p>
          </div>
        </section>

        <div className="add-funds-info">
          <h3>How funding works</h3>
          <ol>
            <li>Enter the amount you want to add.</li>
            <li>Continue to Paystack and complete your payment.</li>
            <li>Our server verifies the transaction with Paystack.</li>
            <li>Your account balance is updated only after successful verification.</li>
          </ol>
        </div>

        <p className="add-funds-footer">
          Need assistance? <a href="/help-support">Contact support</a>
        </p>
      </div>
    </main>
  );
}
