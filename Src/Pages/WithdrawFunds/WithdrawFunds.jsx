
import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./WithdrawFunds.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const formatNaira = (value) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

export default function WithdrawFunds() {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  useEffect(() => {
    async function loadBalance() {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData?.user) {
          throw new Error("Please sign in to view your account.");
        }

        const { data, error } = await supabase
          .from("wallet_accounts")
          .select("available_balance")
          .eq("user_id", authData.user.id)
          .eq("currency", "NGN")
          .maybeSingle();

        if (error) throw error;

        setBalance(Number(data?.available_balance || 0));
      } catch (error) {
        setMessage(error.message || "Unable to load your balance.");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    }

    loadBalance();
  }, []);

  const numericAmount = Number(amount || 0);

  function selectMaximum() {
    setAmount(String(balance));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      setMessage("The minimum withdrawal amount is ₦100.");
      setMessageType("error");
      return;
    }

    if (numericAmount > balance) {
      setMessage("Your withdrawal amount is greater than your available balance.");
      setMessageType("error");
      return;
    }

    if (!bankName.trim() || !/^\d{10}$/.test(accountNumber)) {
      setMessage("Enter a bank name and a valid 10-digit account number.");
      setMessageType("error");
      return;
    }

    if (!accountName.trim()) {
      setMessage("Confirm the account holder's name before continuing.");
      setMessageType("error");
      return;
    }

    setSubmitting(true);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;

      if (!token) throw new Error("Your session has expired. Please sign in again.");

      const response = await fetch("/api/withdrawals/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: numericAmount,
          currency: "NGN",
          bank_name: bankName.trim(),
          account_number: accountNumber,
          account_name: accountName.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Withdrawal request could not be submitted.");
      }

      setMessage(
        result.message || "Your withdrawal request has been submitted for processing."
      );
      setMessageType("success");
      setAmount("");
    } catch (error) {
      setMessage(error.message || "Unable to submit your withdrawal request.");
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="withdraw-page">
      <div className="withdraw-container">
        <a href="/account-balance" className="withdraw-back">
          ← Back to account balance
        </a>

        <header className="withdraw-heading">
          <div className="withdraw-icon">↗</div>
          <p className="withdraw-eyebrow">GIVEAWAY FINANCIAL SERVICES</p>
          <h1>Withdraw Funds</h1>
          <p>
            Request a withdrawal from your available balance to your
            Nigerian bank account.
          </p>
        </header>

        <section className="withdraw-balance-card">
          <div>
            <span>Available NGN balance</span>
            <strong>
              {loading ? "Loading..." : formatNaira(balance)}
            </strong>
            <small>Only your available balance can be withdrawn.</small>
          </div>
          <div className="withdraw-balance-symbol">₦</div>
        </section>

        <section className="withdraw-form-card">
          <h2>Withdrawal details</h2>
          <p className="withdraw-description">
            Enter the amount and the bank account you want to receive your funds into.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="withdraw-field">
              <label htmlFor="withdraw-amount">Withdrawal amount</label>
              <div className="withdraw-amount-box">
                <span>₦</span>
                <input
                  id="withdraw-amount"
                  type="number"
                  min="100"
                  step="1"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  required
                />
              </div>
              <div className="withdraw-available-row">
                <span>Available: {formatNaira(balance)}</span>
                <button type="button" onClick={selectMaximum} disabled={!balance}>
                  Withdraw maximum
                </button>
              </div>
            </div>

            <div className="withdraw-divider" />

            <h3>Bank account details</h3>

            <div className="withdraw-field">
              <label htmlFor="withdraw-bank">Bank name</label>
              <input
                id="withdraw-bank"
                type="text"
                value={bankName}
                onChange={(event) => setBankName(event.target.value)}
                placeholder="Enter your bank name"
                required
              />
            </div>

            <div className="withdraw-field">
              <label htmlFor="withdraw-account">Account number</label>
              <input
                id="withdraw-account"
                type="text"
                inputMode="numeric"
                maxLength="10"
                value={accountNumber}
                onChange={(event) =>
                  setAccountNumber(event.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Enter 10-digit account number"
                required
              />
            </div>

            <div className="withdraw-field">
              <label htmlFor="withdraw-account-name">Account holder's name</label>
              <input
                id="withdraw-account-name"
                type="text"
                value={accountName}
                onChange={(event) => setAccountName(event.target.value)}
                placeholder="Name registered with the bank"
                required
              />
              <small>
                This name must be confirmed against the bank account before a
                withdrawal can be processed.
              </small>
            </div>

            <div className="withdraw-summary">
              <div>
                <span>Requested withdrawal</span>
                <strong>{formatNaira(numericAmount)}</strong>
              </div>
              <div>
                <span>Currency</span>
                <strong>NGN</strong>
              </div>
              <p>
                Any applicable withdrawal fee and final payout amount must be
                shown before you confirm the request.
              </p>
            </div>

            {message && (
              <div className={`withdraw-message ${messageType}`} role="status">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="withdraw-submit"
              disabled={loading || submitting || balance <= 0}
            >
              {submitting ? "Submitting request..." : "Submit Withdrawal Request"}
              {!submitting && <span>→</span>}
            </button>
          </form>

          <div className="withdraw-security">
            <span>🔒</span>
            <p>
              Your bank details must be verified before payment. Never share
              your banking PIN, card PIN or OTP with anyone.
            </p>
          </div>
        </section>

        <section className="withdraw-notice">
          <h3>Important information</h3>
          <ul>
            <li>Withdrawals are subject to account and identity verification.</li>
            <li>Requests may require additional security checks.</li>
            <li>Submitting a request does not mean payment has been sent.</li>
            <li>You'll receive a notification when the withdrawal status changes.</li>
          </ul>
        </section>

        <p className="withdraw-footer">
          Need help? <a href="/help-support">Contact GIVEAWAY Support</a>
        </p>
      </div>
    </main>
  );
}
