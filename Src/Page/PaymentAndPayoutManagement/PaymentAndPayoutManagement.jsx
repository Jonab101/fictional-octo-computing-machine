
import React, { useMemo, useState } from "react";
import "./PaymentAndPayoutManagement.css";

export default function PaymentAndPayoutManagement() {
  const [activeTab, setActiveTab] = useState("payments");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Connect these collections to the approved backend later.
  const payments = [];
  const payouts = [];

  const records = activeTab === "payments" ? payments : payouts;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchable = [
        record.id,
        record.reference,
        record.userName,
        record.userId,
        record.email,
        record.paymentMethod,
        record.bankName
      ].join(" ").toLowerCase();

      return (
        searchable.includes(search.toLowerCase()) &&
        (status === "All" || record.status === status)
      );
    });
  }, [records, search, status]);

  const closeDetails = () => setSelectedRecord(null);

  return (
    <main className="ppm-page">
      <header className="ppm-header">
        <div>
          <span className="ppm-breadcrumb">
            ADMINISTRATION / FINANCIAL OPERATIONS
          </span>
          <h1>Payment and Payout Management</h1>
          <p>
            Monitor deposits, verify payments, review withdrawal
            requests and manage payout records.
          </p>
        </div>

        <button
          className="ppm-refresh"
          type="button"
          disabled
          title="Live backend connection required"
        >
          ↻ Refresh Records
        </button>
      </header>

      {/* FINANCIAL SUMMARY */}

      <section className="ppm-stats-grid">
        <article className="ppm-stat-card">
          <div className="ppm-stat-heading">
            <span>Total Payments</span>
            <div className="ppm-icon blue">₦</div>
          </div>
          <strong>—</strong>
          <small>All recorded deposit transactions</small>
        </article>

        <article className="ppm-stat-card">
          <div className="ppm-stat-heading">
            <span>Successful Payments</span>
            <div className="ppm-icon green">✓</div>
          </div>
          <strong>—</strong>
          <small>Payments verified by the backend</small>
        </article>

        <article className="ppm-stat-card">
          <div className="ppm-stat-heading">
            <span>Pending Payouts</span>
            <div className="ppm-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Withdrawal requests awaiting review</small>
        </article>

        <article className="ppm-stat-card">
          <div className="ppm-stat-heading">
            <span>Completed Payouts</span>
            <div className="ppm-icon purple">↗</div>
          </div>
          <strong>—</strong>
          <small>Confirmed payout transactions</small>
        </article>
      </section>

      {/* FINANCIAL TOTALS */}

      <section className="ppm-finance-grid">
        <article className="ppm-finance-card dark">
          <div>
            <span>Total Verified Deposits</span>
            <strong>—</strong>
            <small>Confirmed incoming funds</small>
          </div>
          <div className="ppm-finance-symbol">↓</div>
        </article>

        <article className="ppm-finance-card">
          <div>
            <span>Total Confirmed Payouts</span>
            <strong>—</strong>
            <small>Successfully paid withdrawals</small>
          </div>
          <div className="ppm-finance-symbol">↑</div>
        </article>
      </section>

      {/* PAYMENT AND PAYOUT TABLE */}

      <section className="ppm-panel">
        <div className="ppm-panel-header">
          <div>
            <h2>Financial Transactions</h2>
            <p>
              Review payment deposits and user withdrawal requests.
            </p>
          </div>

          <span className="ppm-record-count">
            {filteredRecords.length} records
          </span>
        </div>

        <div className="ppm-tabs">
          <button
            type="button"
            className={activeTab === "payments" ? "active" : ""}
            onClick={() => {
              setActiveTab("payments");
              setSearch("");
              setStatus("All");
            }}
          >
            Payments & Deposits
          </button>

          <button
            type="button"
            className={activeTab === "payouts" ? "active" : ""}
            onClick={() => {
              setActiveTab("payouts");
              setSearch("");
              setStatus("All");
            }}
          >
            Withdrawals & Payouts
          </button>
        </div>

        <div className="ppm-toolbar">
          <div className="ppm-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder={
                activeTab === "payments"
                  ? "Search payment reference, user or email..."
                  : "Search payout reference, user or bank..."
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter transactions by status"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Successful">Successful</option>
            <option value="Completed">Completed</option>
            <option value="Failed">Failed</option>
            <option value="Rejected">Rejected</option>
            <option value="Reversed">Reversed</option>
          </select>
        </div>

        <div className="ppm-table-wrap">
          {activeTab === "payments" ? (
            <table className="ppm-table">
              <thead>
                <tr>
                  <th>TRANSACTION</th>
                  <th>USER</th>
                  <th>REFERENCE</th>
                  <th>AMOUNT</th>
                  <th>PAYMENT METHOD</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="ppm-empty-cell">
                      <div className="ppm-empty">
                        <div className="ppm-empty-icon">₦</div>
                        <h3>No payment records found</h3>
                        <p>
                          Verified payment records will appear here
                          when the backend is connected.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <strong>{record.id}</strong>
                        <small>Deposit</small>
                      </td>
                      <td>
                        <strong>{record.userName}</strong>
                        <small>{record.userId}</small>
                      </td>
                      <td>{record.reference}</td>
                      <td>{record.amount}</td>
                      <td>{record.paymentMethod}</td>
                      <td>{record.date}</td>
                      <td>
                        <span className={`ppm-status ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="ppm-view-btn"
                          onClick={() => setSelectedRecord(record)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <table className="ppm-table">
              <thead>
                <tr>
                  <th>PAYOUT ID</th>
                  <th>USER</th>
                  <th>REFERENCE</th>
                  <th>AMOUNT</th>
                  <th>BANK</th>
                  <th>ACCOUNT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="ppm-empty-cell">
                      <div className="ppm-empty">
                        <div className="ppm-empty-icon">↗</div>
                        <h3>No payout requests found</h3>
                        <p>
                          Withdrawal and payout records will appear
                          here when the backend is connected.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td><strong>{record.id}</strong></td>
                      <td>
                        <strong>{record.userName}</strong>
                        <small>{record.userId}</small>
                      </td>
                      <td>{record.reference}</td>
                      <td>{record.amount}</td>
                      <td>{record.bankName}</td>
                      <td>{record.accountNumber}</td>
                      <td>
                        <span className={`ppm-status ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="ppm-view-btn"
                          onClick={() => setSelectedRecord(record)}
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        <div className="ppm-table-footer">
          <span>
            Showing {filteredRecords.length} of {records.length} records
          </span>
          <span>Live backend connection required</span>
        </div>
      </section>

      {/* PAYMENT SECURITY */}

      <section className="ppm-security-panel">
        <div className="ppm-security-icon">!</div>
        <div>
          <h3>Payment verification and payout security</h3>
          <p>
            Payment records must be verified using trusted server-side
            payment-provider verification and signed webhook events.
            Never credit a user's balance from a browser success message
            alone. Payouts must be authorised, reconciled against the
            payment provider and recorded in an auditable transaction ledger.
          </p>
        </div>
      </section>

      {/* DETAILS MODAL */}

      {selectedRecord && (
        <div
          className="ppm-modal-overlay"
          onClick={closeDetails}
        >
          <section
            className="ppm-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ppm-modal-title"
          >
            <div className="ppm-modal-header">
              <div>
                <span>FINANCIAL RECORD REVIEW</span>
                <h2 id="ppm-modal-title">Transaction Details</h2>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="ppm-detail-list">
              {Object.entries(selectedRecord).map(([key, value]) => (
                <div key={key}>
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                  <strong>{String(value ?? "Not available")}</strong>
                </div>
              ))}
            </div>

            <div className="ppm-modal-notice">
              Read-only transaction review. Payment verification,
              withdrawal approval and payout execution are not enabled
              until secure backend processing is implemented.
            </div>

            <button
              type="button"
              className="ppm-close-btn"
              onClick={closeDetails}
            >
              Close Review
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
