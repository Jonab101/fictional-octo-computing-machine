
import React, { useCallback, useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./AccountBalance.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const formatMoney = (amount, currency) => {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));
  } catch {
    return `${currency || ""} ${Number(amount || 0).toLocaleString()}`;
  }
};

const formatDate = (date) => {
  if (!date) return "—";

  const value = new Date(date);
  return Number.isNaN(value.getTime())
    ? "—"
    : value.toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
};

const statusLabel = {
  completed: "Completed",
  pending: "Pending",
  processing: "Processing",
  failed: "Failed",
  reversed: "Reversed",
};

const typeLabel = {
  deposit: "Deposit",
  giveaway_received: "Giveaway received",
  withdrawal: "Withdrawal",
  giveaway_sent: "Giveaway sent",
  refund: "Refund",
  adjustment: "Account adjustment",
};

export default function AccountBalance() {
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadWallet = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setError("Please log in to view your account balance.");
        setWallets([]);
        setTransactions([]);
        return;
      }

      const [walletResult, transactionResult] = await Promise.all([
        supabase
          .from("wallet_accounts")
          .select(
            "id, currency, available_balance, pending_balance, reserved_balance, updated_at"
          )
          .eq("user_id", user.id)
          .order("currency"),

        supabase
          .from("wallet_transactions")
          .select(
            "id, reference, transaction_type, description, amount, currency, status, created_at"
          )
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(8),
      ]);

      if (walletResult.error) throw walletResult.error;
      if (transactionResult.error) throw transactionResult.error;

      setWallets(walletResult.data || []);
      setTransactions(transactionResult.data || []);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Account balance error:", err);
      setError(
        err.message || "Unable to retrieve your account balance."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWallet();
  }, [loadWallet]);

  const hasWallets = wallets.length > 0;

  return (
    <main className="balance-page">
      <div className="balance-container">
        <header className="balance-header">
          <div>
            <span className="balance-eyebrow">FINANCIAL OVERVIEW</span>
            <h1>Account Balance</h1>
            <p>
              View your recorded funds, pending amounts and wallet activity.
            </p>
          </div>

          <button
            className="balance-refresh"
            onClick={loadWallet}
            disabled={loading}
          >
            ↻ {loading ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        <section className="balance-warning">
          <span>ⓘ</span>
          <p>
            Your balance reflects wallet records confirmed by the platform's
            authorised payment and accounting system. Giveaway selections
            and unprocessed allocations are not available funds.
          </p>
        </section>

        {error && (
          <section className="balance-error" role="alert">
            <strong>Unable to load your wallet</strong>
            <p>{error}</p>
            <button onClick={loadWallet}>Try again</button>
          </section>
        )}

        {!error && loading ? (
          <section className="balance-loading">
            <div className="balance-spinner" />
            <p>Loading your account balance...</p>
          </section>
        ) : !error && !hasWallets ? (
          <section className="balance-empty">
            <div className="balance-empty-icon">◈</div>
            <h2>No wallet account found</h2>
            <p>
              Your wallet balance will appear here when a wallet account
              has been created for you through the platform's authorised
              financial system.
            </p>
          </section>
        ) : !error ? (
          <>
            <section className="balance-wallets">
              {wallets.map((wallet) => (
                <article className="balance-wallet-card" key={wallet.id}>
                  <div className="balance-wallet-top">
                    <span>{wallet.currency} WALLET</span>
                    <span className="balance-wallet-symbol">◈</span>
                  </div>

                  <span className="balance-main-label">
                    AVAILABLE BALANCE
                  </span>
                  <strong className="balance-main-amount">
                    {formatMoney(wallet.available_balance, wallet.currency)}
                  </strong>

                  <div className="balance-wallet-breakdown">
                    <div>
                      <span>Pending</span>
                      <strong>
                        {formatMoney(wallet.pending_balance, wallet.currency)}
                      </strong>
                    </div>
                    <div>
                      <span>Reserved</span>
                      <strong>
                        {formatMoney(wallet.reserved_balance, wallet.currency)}
                      </strong>
                    </div>
                  </div>

                  <small>
                    Updated {formatDate(wallet.updated_at)}
                  </small>
                </article>
              ))}
            </section>

            <section className="balance-actions">
              <a href="/add-funds" className="balance-action-primary">
                <span>＋</span>
                Add Funds
              </a>
              <a href="/withdraw-funds" className="balance-action-secondary">
                <span>↗</span>
                Withdraw Funds
              </a>
              <a href="/transactions" className="balance-action-secondary">
                <span>↔</span>
                All Transactions
              </a>
            </section>

            <section className="balance-transaction-section">
              <div className="balance-section-heading">
                <div>
                  <h2>Recent wallet activity</h2>
                  <p>Your latest recorded wallet transactions.</p>
                </div>
                <a href="/transactions">View all</a>
              </div>

              {transactions.length === 0 ? (
                <div className="balance-no-transactions">
                  No wallet transactions have been recorded yet.
                </div>
              ) : (
                <div className="balance-transaction-list">
                  {transactions.map((transaction) => {
                    const isIncoming = [
                      "deposit",
                      "giveaway_received",
                      "refund",
                    ].includes(transaction.transaction_type);

                    return (
                      <article
                        className="balance-transaction"
                        key={transaction.id}
                      >
                        <div className="balance-transaction-icon">
                          {isIncoming ? "↓" : "↑"}
                        </div>

                        <div className="balance-transaction-info">
                          <strong>
                            {typeLabel[transaction.transaction_type] ||
                              transaction.description ||
                              "Wallet transaction"}
                          </strong>
                          <span>{formatDate(transaction.created_at)}</span>
                          <small>
                            Ref: {transaction.reference || "Not assigned"}
                          </small>
                        </div>

                        <div className="balance-transaction-value">
                          <strong className={isIncoming ? "incoming" : "outgoing"}>
                            {isIncoming ? "+" : "−"}
                            {formatMoney(
                              transaction.amount,
                              transaction.currency
                            )}
                          </strong>
                          <span
                            className={`balance-transaction-status status-${transaction.status}`}
                          >
                            {statusLabel[transaction.status] ||
                              transaction.status}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            <p className="balance-updated">
              {lastUpdated
                ? `Information retrieved ${lastUpdated.toLocaleTimeString()}`
                : ""}
            </p>
          </>
        ) : null}

        <footer className="balance-footer">
          <a href="/help-support">Need help with your balance?</a>
          <a href="/privacy">Privacy and security</a>
        </footer>
      </div>
    </main>
  );
}
