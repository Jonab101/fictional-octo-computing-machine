
import React, { useState } from "react";
import "./Transactions.css";

function Transactions() {
  const [activeTab, setActiveTab] = useState("All Transactions");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("All Time");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Demonstration records only.
  // Replace these with authenticated user's real transaction records.
  const [transactions] = useState([
    {
      id: "GIV-TXN-2026-001",
      title: "Voluntary Contribution",
      description: "Platform giving activity",
      type: "Giving",
      amount: 5000,
      currency: "NGN",
      date: "2026-12-10",
      method: "Bank Transfer",
      status: "Completed",
      reference: "GIVREF001234",
    },
    {
      id: "GIV-TXN-2026-002",
      title: "Assistance Request",
      description: "Assistance application record",
      type: "Assistance",
      amount: 0,
      currency: "NGN",
      date: "2026-12-08",
      method: "Not Applicable",
      status: "Pending",
      reference: "GIVREF001235",
    },
    {
      id: "GIV-TXN-2026-003",
      title: "Voluntary Contribution",
      description: "Platform giving activity",
      type: "Giving",
      amount: 2500,
      currency: "NGN",
      date: "2026-12-05",
      method: "Card",
      status: "Completed",
      reference: "GIVREF001236",
    },
    {
      id: "GIV-TXN-2026-004",
      title: "Contribution Attempt",
      description: "Payment attempt",
      type: "Giving",
      amount: 1500,
      currency: "NGN",
      date: "2026-12-02",
      method: "Bank Transfer",
      status: "Failed",
      reference: "GIVREF001237",
    },
    {
      id: "GIV-TXN-2026-005",
      title: "Voluntary Contribution",
      description: "Platform giving activity",
      type: "Giving",
      amount: 10000,
      currency: "NGN",
      date: "2026-11-25",
      method: "Card",
      status: "Completed",
      reference: "GIVREF001238",
    }
  ]);

  const formatAmount = (amount, currency) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2
    }).format(amount);

  const formatDate = (date) =>
    new Date(date + "T12:00:00").toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesTab =
      activeTab === "All Transactions" ||
      transaction.type === activeTab;

    const matchesSearch =
      transaction.title.toLowerCase().includes(search.toLowerCase()) ||
      transaction.id.toLowerCase().includes(search.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(search.toLowerCase());

    const transactionDate = new Date(transaction.date + "T12:00:00");
    const today = new Date();
    const cutoff = new Date();

    if (dateFilter === "Last 7 Days") {
      cutoff.setDate(today.getDate() - 7);
    } else if (dateFilter === "Last 30 Days") {
      cutoff.setDate(today.getDate() - 30);
    } else if (dateFilter === "Last 90 Days") {
      cutoff.setDate(today.getDate() - 90);
    }

    const matchesDate =
      dateFilter === "All Time" ||
      transactionDate >= new Date(cutoff.toDateString());

    return matchesTab && matchesSearch && matchesDate;
  });

  const completedTransactions = transactions.filter(
    (transaction) => transaction.status === "Completed"
  );

  const totalGiving = completedTransactions
    .filter((transaction) => transaction.type === "Giving")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const handleExport = () => {
    const headings = [
      "Transaction ID",
      "Description",
      "Type",
      "Amount",
      "Currency",
      "Date",
      "Payment Method",
      "Status",
      "Reference"
    ];

    const rows = filteredTransactions.map((transaction) => [
      transaction.id,
      transaction.title,
      transaction.type,
      transaction.amount,
      transaction.currency,
      transaction.date,
      transaction.method,
      transaction.status,
      transaction.reference
    ]);

    const csvContent = [
      headings,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "giveaway-transactions-demo.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="transactions-page">
      <header className="transactions-header">
        <div className="transactions-header-inner">
          <a href="/" className="transactions-logo">
            GIVE<span>AWAY</span>
          </a>

          <nav className="transactions-nav">
            <a href="/">Home</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/help-support">Help & Support</a>
          </nav>

          <a href="/dashboard" className="transactions-dashboard-btn">
            Dashboard
          </a>
        </div>
      </header>

      <main className="transactions-main">
        <div className="transactions-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/dashboard">Dashboard</a>
          <span>/</span>
          <strong>Payment & Transactions</strong>
        </div>

        <section className="transactions-heading">
          <div>
            <span className="transactions-eyebrow">
              FINANCIAL ACTIVITY
            </span>
            <h1>Payments & Transactions</h1>
            <p>
              View your payment activity, contribution records and
              transaction history.
            </p>
          </div>

          <button
            className="export-transactions-btn"
            onClick={handleExport}
          >
            ↓ Export Records
          </button>
        </section>

        <div className="transactions-demo-notice">
          <strong>Transaction records page:</strong> All transactions made on are displayed here.
        </div>

        <section className="transaction-summary">
          <div className="transaction-summary-card">
            <div className="summary-card-top">
              <span>Total Giving</span>
              <span className="summary-icon green">₦</span>
            </div>
            <h2>{formatAmount(totalGiving, "NGN")}</h2>
            <p>Completed sample giving records</p>
          </div>

          <div className="transaction-summary-card">
            <div className="summary-card-top">
              <span>Completed Transactions</span>
              <span className="summary-icon blue">✓</span>
            </div>
            <h2>{completedTransactions.length}</h2>
            <p>Sample completed records</p>
          </div>

          <div className="transaction-summary-card">
            <div className="summary-card-top">
              <span>Pending Transactions</span>
              <span className="summary-icon orange">◷</span>
            </div>
            <h2>
              {
                transactions.filter(
                  (item) => item.status === "Pending"
                ).length
              }
            </h2>
            <p>Awaiting an outcome</p>
          </div>

          <div className="transaction-summary-card">
            <div className="summary-card-top">
              <span>Failed Transactions</span>
              <span className="summary-icon red">!</span>
            </div>
            <h2>
              {
                transactions.filter(
                  (item) => item.status === "Failed"
                ).length
              }
            </h2>
            <p>Unsuccessful sample records</p>
          </div>
        </section>

        <section className="transactions-history">
          <div className="transactions-history-heading">
            <div>
              <h2>Transaction History</h2>
              <p>Review and manage your transaction records.</p>
            </div>

            <span className="records-count">
              {filteredTransactions.length} records
            </span>
          </div>

          <div className="transaction-tabs">
            {[
              "All Transactions",
              "Giving",
              "Assistance"
            ].map((tab) => (
              <button
                key={tab}
                className={
                  activeTab === tab
                    ? "transaction-tab active"
                    : "transaction-tab"
                }
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="transaction-filters">
            <div className="transaction-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search by transaction ID or reference..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>

          <div className="transaction-table-wrapper">
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>TRANSACTION</th>
                  <th>TYPE</th>
                  <th>AMOUNT</th>
                  <th>DATE</th>
                  <th>METHOD</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <strong>{transaction.title}</strong>
                        <small>{transaction.id}</small>
                      </td>

                      <td>{transaction.type}</td>

                      <td className="transaction-amount">
                        {formatAmount(
                          transaction.amount,
                          transaction.currency
                        )}
                      </td>

                      <td>{formatDate(transaction.date)}</td>

                      <td>{transaction.method}</td>

                      <td>
                        <span
                          className={`transaction-status ${transaction.status.toLowerCase()}`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="transaction-view-btn"
                          onClick={() =>
                            setSelectedTransaction(transaction)
                          }
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="transaction-empty">
                      <h3>No transactions found</h3>
                      <p>
                        Try changing your search or date filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="transactions-table-footer">
            <span>
              Showing {filteredTransactions.length} of{" "}
              {transactions.length} sample records
            </span>
          </div>
        </section>

        <section className="transaction-information">
          <div className="transaction-info-icon">i</div>
          <div>
            <h3>Important Payment Information</h3>
            <p>
              Only rely on transaction records confirmed by the official
              payment provider and GIVEAWAY system. A screenshot or
              payment notification alone does not establish that a
              transaction has been successfully received.
            </p>
          </div>
        </section>

        <section className="transaction-support">
          <div>
            <h3>Need help with a transaction?</h3>
            <p>
              If you notice an unfamiliar transaction or payment problem,
              contact our support team with the relevant reference.
            </p>
          </div>
          <a href="/help-support">Contact Support →</a>
        </section>
      </main>

      {selectedTransaction && (
        <div
          className="transaction-modal-overlay"
          onClick={() => setSelectedTransaction(null)}
        >
          <div
            className="transaction-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="transaction-modal-heading">
              <div>
                <span>TRANSACTION DETAILS</span>
                <h2>Transaction Information</h2>
              </div>
              <button
                onClick={() => setSelectedTransaction(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="transaction-modal-amount">
              {formatAmount(
                selectedTransaction.amount,
                selectedTransaction.currency
              )}
              <span
                className={`transaction-status ${selectedTransaction.status.toLowerCase()}`}
              >
                {selectedTransaction.status}
              </span>
            </div>

            <div className="transaction-detail-list">
              <div>
                <span>Transaction ID</span>
                <strong>{selectedTransaction.id}</strong>
              </div>
              <div>
                <span>Description</span>
                <strong>{selectedTransaction.title}</strong>
              </div>
              <div>
                <span>Transaction Type</span>
                <strong>{selectedTransaction.type}</strong>
              </div>
              <div>
                <span>Payment Method</span>
                <strong>{selectedTransaction.method}</strong>
              </div>
              <div>
                <span>Date</span>
                <strong>{formatDate(selectedTransaction.date)}</strong>
              </div>
              <div>
                <span>Reference Number</span>
                <strong>{selectedTransaction.reference}</strong>
              </div>
            </div>

            <div className="transaction-modal-note">
              This is a demonstration record, not a verified payment receipt.
            </div>

            <button
              className="transaction-modal-close"
              onClick={() => setSelectedTransaction(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      <footer className="transactions-footer">
        <div className="transactions-footer-inner">
          <a href="/" className="transactions-logo">
            GIVE<span>AWAY</span>
          </a>
          <p>Give a Little. Receive Unexpectedly. Change Someone's Life.</p>
          <span>
            © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default Transactions;
