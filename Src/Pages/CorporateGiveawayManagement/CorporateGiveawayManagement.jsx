
import React, { useMemo, useState } from "react";
import "./CorporateGiveawayManagement.css";

export default function CorporateGiveawayManagement() {
  const [activeTab, setActiveTab] = useState("giveaways");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Empty until connected to the approved live backend.
  const corporateGiveaways = [];
  const companyAccounts = [];

  const records =
    activeTab === "giveaways"
      ? corporateGiveaways
      : companyAccounts;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchable = [
        record.id,
        record.reference,
        record.companyName,
        record.companyId,
        record.title,
        record.contactEmail
      ].join(" ").toLowerCase();

      const matchesSearch =
        searchable.includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || record.status === status;

      const matchesType =
        type === "All" || record.giveawayType === type;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [records, search, status, type]);

  const closeDetails = () => setSelectedRecord(null);

  return (
    <main className="cgm-page">

      {/* HEADER */}

      <header className="cgm-header">
        <div>
          <span className="cgm-breadcrumb">
            ADMINISTRATION / CORPORATE OPERATIONS
          </span>

          <h1>Corporate Giveaway Management</h1>

          <p>
            Manage corporate accounts, employee rewards, customer
            giveaways, sponsorships and company distributions.
          </p>
        </div>

        <button
          type="button"
          className="cgm-refresh-btn"
          disabled
          title="Live backend connection required"
        >
          ↻ Refresh Records
        </button>
      </header>

      {/* STATISTICS */}

      <section className="cgm-stat-grid">

        <article className="cgm-stat-card">
          <div className="cgm-stat-heading">
            <span>Corporate Giveaways</span>
            <div className="cgm-stat-icon blue">▣</div>
          </div>
          <strong>—</strong>
          <small>Total registered corporate giveaways</small>
        </article>

        <article className="cgm-stat-card">
          <div className="cgm-stat-heading">
            <span>Registered Companies</span>
            <div className="cgm-stat-icon purple">♙</div>
          </div>
          <strong>—</strong>
          <small>Verified corporate accounts</small>
        </article>

        <article className="cgm-stat-card">
          <div className="cgm-stat-heading">
            <span>Active Distributions</span>
            <div className="cgm-stat-icon green">↗</div>
          </div>
          <strong>—</strong>
          <small>Currently running distributions</small>
        </article>

        <article className="cgm-stat-card">
          <div className="cgm-stat-heading">
            <span>Pending Reviews</span>
            <div className="cgm-stat-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Awaiting administrative review</small>
        </article>

      </section>

      {/* FINANCIAL OVERVIEW */}

      <section className="cgm-finance-grid">

        <article className="cgm-finance-card primary">
          <div>
            <span>Total Corporate Funding</span>
            <strong>—</strong>
            <small>Verified corporate funding records</small>
          </div>
          <div className="cgm-finance-symbol">₦</div>
        </article>

        <article className="cgm-finance-card">
          <div>
            <span>Total Corporate Distribution</span>
            <strong>—</strong>
            <small>Confirmed recipient credits and payouts</small>
          </div>
          <div className="cgm-finance-symbol">↗</div>
        </article>

      </section>

      {/* CORPORATE SERVICES */}

      <section className="cgm-services-section">
        <div className="cgm-section-title">
          <div>
            <h2>Corporate Giveaway Categories</h2>
            <p>Manage the different corporate distribution programmes.</p>
          </div>
        </div>

        <div className="cgm-service-grid">

          <article className="cgm-service-card">
            <div className="cgm-service-icon blue">♙</div>
            <h3>Employee Rewards</h3>
            <p>
              Manage employee financial rewards, staff support
              and company benefit distributions.
            </p>
          </article>

          <article className="cgm-service-card">
            <div className="cgm-service-icon green">★</div>
            <h3>Customer Giveaways</h3>
            <p>
              Manage customer rewards, promotional distributions
              and loyalty programmes.
            </p>
          </article>

          <article className="cgm-service-card">
            <div className="cgm-service-icon purple">♡</div>
            <h3>Corporate Sponsorships</h3>
            <p>
              Review company-sponsored financial assistance
              and social-impact programmes.
            </p>
          </article>

          <article className="cgm-service-card">
            <div className="cgm-service-icon orange">◎</div>
            <h3>Community Support</h3>
            <p>
              Monitor corporate community assistance and
              approved beneficiary distributions.
            </p>
          </article>

        </div>
      </section>

      {/* MANAGEMENT TABLE */}

      <section className="cgm-panel">

        <div className="cgm-panel-header">
          <div>
            <h2>Corporate Operations</h2>
            <p>
              Review corporate giveaway activities and company accounts.
            </p>
          </div>

          <span className="cgm-record-count">
            {filteredRecords.length} records
          </span>
        </div>

        <div className="cgm-tabs">
          <button
            type="button"
            className={activeTab === "giveaways" ? "active" : ""}
            onClick={() => {
              setActiveTab("giveaways");
              setSearch("");
              setStatus("All");
              setType("All");
            }}
          >
            Corporate Giveaways
          </button>

          <button
            type="button"
            className={activeTab === "companies" ? "active" : ""}
            onClick={() => {
              setActiveTab("companies");
              setSearch("");
              setStatus("All");
              setType("All");
            }}
          >
            Company Accounts
          </button>
        </div>

        <div className="cgm-toolbar">

          <div className="cgm-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder={
                activeTab === "giveaways"
                  ? "Search giveaway, company or reference..."
                  : "Search company name, ID or email..."
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Suspended">Suspended</option>
            <option value="Rejected">Rejected</option>
          </select>

          {activeTab === "giveaways" && (
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              aria-label="Filter by corporate giveaway type"
            >
              <option value="All">All Categories</option>
              <option value="Employee Rewards">Employee Rewards</option>
              <option value="Customer Rewards">Customer Rewards</option>
              <option value="Sponsorship">Sponsorship</option>
              <option value="Community Support">Community Support</option>
            </select>
          )}

        </div>

        <div className="cgm-table-wrap">

          {activeTab === "giveaways" ? (

            <table className="cgm-table">
              <thead>
                <tr>
                  <th>GIVEAWAY</th>
                  <th>COMPANY</th>
                  <th>REFERENCE</th>
                  <th>CATEGORY</th>
                  <th>FUNDING</th>
                  <th>RECIPIENTS</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="cgm-empty-cell">
                      <div className="cgm-empty">
                        <div className="cgm-empty-icon">▣</div>
                        <h3>No corporate giveaway records</h3>
                        <p>
                          Corporate giveaway records will appear
                          here when the approved backend is connected.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <strong>{record.title}</strong>
                        <small>{record.id}</small>
                      </td>

                      <td>{record.companyName}</td>
                      <td>{record.reference}</td>
                      <td>{record.giveawayType}</td>
                      <td>{record.amount}</td>
                      <td>{record.recipients}</td>

                      <td>
                        <span className={`cgm-status ${record.status.toLowerCase().replace(/\s+/g, "-")}`}>
                          {record.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="cgm-view-btn"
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

            <table className="cgm-table">
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>COMPANY ID</th>
                  <th>CONTACT EMAIL</th>
                  <th>ACCOUNT TYPE</th>
                  <th>REGISTRATION DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="cgm-empty-cell">
                      <div className="cgm-empty">
                        <div className="cgm-empty-icon">♙</div>
                        <h3>No company accounts available</h3>
                        <p>
                          Registered corporate accounts will appear
                          here after the backend is connected.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td><strong>{record.companyName}</strong></td>
                      <td>{record.companyId}</td>
                      <td>{record.contactEmail}</td>
                      <td>{record.accountType}</td>
                      <td>{record.registrationDate}</td>

                      <td>
                        <span className={`cgm-status ${record.status.toLowerCase().replace(/\s+/g, "-")}`}>
                          {record.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="cgm-view-btn"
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

        <div className="cgm-table-footer">
          <span>
            Showing {filteredRecords.length} of {records.length} records
          </span>
          <span>Live backend connection required</span>
        </div>

      </section>

      {/* ADMINISTRATIVE SAFETY */}

      <section className="cgm-notice">
        <div className="cgm-notice-icon">!</div>

        <div>
          <h3>Corporate account and distribution controls</h3>
          <p>
            Company verification, employee identity matching, funding
            confirmation and recipient distribution must be validated
            by the backend. Only authorised administrators should approve
            corporate accounts or release distributions. All financial
            operations must have traceable records.
          </p>
        </div>
      </section>

      {/* RECORD DETAILS MODAL */}

      {selectedRecord && (
        <div
          className="cgm-modal-overlay"
          onClick={closeDetails}
        >
          <section
            className="cgm-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cgm-modal-title"
          >

            <div className="cgm-modal-header">
              <div>
                <span>CORPORATE RECORD REVIEW</span>
                <h2 id="cgm-modal-title">Record Details</h2>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="cgm-detail-list">
              {Object.entries(selectedRecord).map(([key, value]) => (
                <div key={key}>
                  <span>
                    {key.replace(/([A-Z])/g, " $1")}
                  </span>
                  <strong>{String(value ?? "Not available")}</strong>
                </div>
              ))}
            </div>

            <div className="cgm-modal-notice">
              This is a read-only record review. Approval, suspension,
              funding and payout actions require authorised backend
              functionality and an audit trail.
            </div>

            <button
              type="button"
              className="cgm-close-btn"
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
