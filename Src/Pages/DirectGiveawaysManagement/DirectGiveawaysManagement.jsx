
import React, { useMemo, useState } from "react";
import "./DirectGiveawaysManagement.css";

export default function AdminDirectGiveaways() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Transactions");
  const [selectedGiveaway, setSelectedGiveaway] = useState(null);

  // Replace with verified records from the secure backend.
  const giveaways = [];

  const filteredGiveaways = useMemo(() => {
    return giveaways.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        item.reference,
        item.sender,
        item.senderId,
        item.recipient,
        item.recipientId
      ].join(" ").toLowerCase().includes(query);

      const matchesStatus =
        status === "All Transactions" || item.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const closeDetails = () => setSelectedGiveaway(null);

  return (
    <main className="direct-admin-page">
      <header className="direct-admin-header">
        <div>
          <span className="direct-admin-breadcrumb">
            ADMINISTRATION / GIVEAWAY OPERATIONS / DIRECT GIVEAWAYS
          </span>
          <h1>Direct Giveaway Management</h1>
          <p>
            Monitor and review direct financial distributions between users.
          </p>
        </div>

        <button
          className="direct-refresh-btn"
          disabled
          type="button"
          title="Backend connection required"
        >
          ↻ Refresh
        </button>
      </header>

      <section className="direct-stat-grid">
        <article className="direct-stat-card">
          <div className="direct-stat-heading">
            <span>Total Giveaways</span>
            <div className="direct-stat-icon blue">↗</div>
          </div>
          <strong>—</strong>
          <small>All direct giveaway transactions</small>
        </article>

        <article className="direct-stat-card">
          <div className="direct-stat-heading">
            <span>Pending</span>
            <div className="direct-stat-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Awaiting payment or processing</small>
        </article>

        <article className="direct-stat-card">
          <div className="direct-stat-heading">
            <span>Completed</span>
            <div className="direct-stat-icon green">✓</div>
          </div>
          <strong>—</strong>
          <small>Successfully distributed</small>
        </article>

        <article className="direct-stat-card">
          <div className="direct-stat-heading">
            <span>Failed / Disputed</span>
            <div className="direct-stat-icon red">!</div>
          </div>
          <strong>—</strong>
          <small>Require investigation</small>
        </article>
      </section>

      <section className="direct-money-summary">
        <div>
          <span>Total Value of Direct Giveaways</span>
          <strong>—</strong>
          <small>Calculated from verified transactions</small>
        </div>
        <div className="direct-money-icon">₦</div>
      </section>

      <section className="direct-admin-panel">
        <div className="direct-panel-heading">
          <div>
            <h2>Direct Giveaway Transactions</h2>
            <p>
              Review sender, recipient, payment and distribution records.
            </p>
          </div>
          <span className="direct-record-count">
            {filteredGiveaways.length} records
          </span>
        </div>

        <div className="direct-toolbar">
          <div className="direct-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search reference, sender, recipient or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter transactions"
          >
            <option>All Transactions</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Completed</option>
            <option>Failed</option>
            <option>Disputed</option>
            <option>Reversed</option>
          </select>
        </div>

        <div className="direct-table-wrap">
          <table className="direct-table">
            <thead>
              <tr>
                <th>REFERENCE</th>
                <th>SENDER</th>
                <th>RECIPIENT</th>
                <th>AMOUNT</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredGiveaways.length === 0 ? (
                <tr>
                  <td colSpan="7" className="direct-empty-cell">
                    <div className="direct-empty">
                      <div className="direct-empty-icon">↗</div>
                      <h3>No direct giveaway records</h3>
                      <p>
                        Verified direct giveaway transactions will appear
                        here when the backend is connected.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredGiveaways.map((item) => (
                  <tr key={item.id}>
                    <td className="direct-reference">{item.reference}</td>
                    <td>
                      <strong>{item.sender}</strong>
                      <small>{item.senderId}</small>
                    </td>
                    <td>
                      <strong>{item.recipient}</strong>
                      <small>{item.recipientId}</small>
                    </td>
                    <td className="direct-amount">{item.amount}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className={`direct-status ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="direct-view-btn"
                        type="button"
                        onClick={() => setSelectedGiveaway(item)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="direct-table-footer">
          <span>
            Showing {filteredGiveaways.length} of {giveaways.length} records
          </span>
          <span>Live transaction connection required</span>
        </div>
      </section>

      <section className="direct-admin-note">
        <div className="direct-note-icon">i</div>
        <div>
          <h3>Financial transaction security</h3>
          <p>
            Only verified payment-provider events and trusted backend
            ledger records should confirm a giveaway. Administrators
            must not manually mark an unverified payment as completed.
            Reversals, disputes and corrections must retain their
            original references and audit history.
          </p>
        </div>
      </section>

      {selectedGiveaway && (
        <div
          className="direct-modal-overlay"
          onClick={closeDetails}
        >
          <section
            className="direct-details-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="direct-details-title"
          >
            <div className="direct-modal-header">
              <div>
                <span>TRANSACTION DETAILS</span>
                <h2 id="direct-details-title">Direct Giveaway</h2>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="direct-detail-list">
              <div><span>Reference</span><strong>{selectedGiveaway.reference}</strong></div>
              <div><span>Sender</span><strong>{selectedGiveaway.sender}</strong></div>
              <div><span>Sender ID</span><strong>{selectedGiveaway.senderId}</strong></div>
              <div><span>Recipient</span><strong>{selectedGiveaway.recipient}</strong></div>
              <div><span>Recipient ID</span><strong>{selectedGiveaway.recipientId}</strong></div>
              <div><span>Amount</span><strong>{selectedGiveaway.amount}</strong></div>
              <div><span>Date</span><strong>{selectedGiveaway.date}</strong></div>
              <div><span>Status</span><strong>{selectedGiveaway.status}</strong></div>
              <div><span>Payment Reference</span><strong>{selectedGiveaway.paymentReference || "Not available"}</strong></div>
            </div>

            <p className="direct-modal-warning">
              Read-only review. Financial changes require authorised
              backend operations.
            </p>

            <button
              type="button"
              className="direct-modal-close"
              onClick={closeDetails}
            >
              Close
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
