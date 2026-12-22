
import React, { useMemo, useState } from "react";
import "./RandomGiveawaysandDrawManagement.css";

export default function RandomGiveawaysandDrawManagement() {
  const [activeTab, setActiveTab] = useState("giveaways");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Live records will be supplied by the approved backend.
  const randomGiveaways = [];
  const drawRecords = [];

  const records =
    activeTab === "giveaways" ? randomGiveaways : drawRecords;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchable = [
        record.id,
        record.reference,
        record.organiser,
        record.organiserId,
        record.title
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(search.toLowerCase());
      const matchesStatus =
        status === "All" || record.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [records, search, status]);

  const closeDetails = () => setSelectedRecord(null);

  return (
    <main className="rgdm-page">

      <header className="rgdm-header">
        <div>
          <span className="rgdm-breadcrumb">
            ADMINISTRATION / GIVEAWAY OPERATIONS
          </span>
          <h1>Random Giveaway & Draw Management</h1>
          <p>
            Manage random giveaways, monitor draw operations and
            review recipient allocation records.
          </p>
        </div>

        <button
          className="rgdm-refresh"
          type="button"
          disabled
          title="Connect the backend to refresh live records"
        >
          ↻ Refresh
        </button>
      </header>

      {/* SUMMARY CARDS */}

      <section className="rgdm-stat-grid">
        <article className="rgdm-stat-card">
          <div className="rgdm-stat-top">
            <span>Total Random Giveaways</span>
            <div className="rgdm-icon blue">↗</div>
          </div>
          <strong>—</strong>
          <small>All random giveaway campaigns</small>
        </article>

        <article className="rgdm-stat-card">
          <div className="rgdm-stat-top">
            <span>Active Giveaways</span>
            <div className="rgdm-icon green">✓</div>
          </div>
          <strong>—</strong>
          <small>Currently accepting or processing</small>
        </article>

        <article className="rgdm-stat-card">
          <div className="rgdm-stat-top">
            <span>Pending Draws</span>
            <div className="rgdm-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Awaiting authorised draw processing</small>
        </article>

        <article className="rgdm-stat-card">
          <div className="rgdm-stat-top">
            <span>Completed Draws</span>
            <div className="rgdm-icon purple">★</div>
          </div>
          <strong>—</strong>
          <small>Successfully recorded draws</small>
        </article>
      </section>

      {/* FINANCIAL SUMMARY */}

      <section className="rgdm-finance-grid">
        <div className="rgdm-finance-card">
          <div>
            <span>Total Random Giveaway Funding</span>
            <strong>—</strong>
            <small>Verified funding records only</small>
          </div>
          <div className="rgdm-finance-symbol">₦</div>
        </div>

        <div className="rgdm-finance-card light">
          <div>
            <span>Total Distributed</span>
            <strong>—</strong>
            <small>Confirmed recipient credits</small>
          </div>
          <div className="rgdm-finance-symbol">↗</div>
        </div>
      </section>

      {/* MAIN MANAGEMENT PANEL */}

      <section className="rgdm-panel">

        <div className="rgdm-panel-heading">
          <div>
            <h2>Random Giveaway Operations</h2>
            <p>
              Manage giveaway funding and random recipient selection records.
            </p>
          </div>

          <span className="rgdm-record-count">
            {filteredRecords.length} records
          </span>
        </div>

        <div className="rgdm-tabs">
          <button
            type="button"
            className={activeTab === "giveaways" ? "active" : ""}
            onClick={() => {
              setActiveTab("giveaways");
              setStatus("All");
              setSearch("");
            }}
          >
            Random Giveaways
          </button>

          <button
            type="button"
            className={activeTab === "draws" ? "active" : ""}
            onClick={() => {
              setActiveTab("draws");
              setStatus("All");
              setSearch("");
            }}
          >
            Draw Records
          </button>
        </div>

        <div className="rgdm-toolbar">
          <div className="rgdm-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder={
                activeTab === "giveaways"
                  ? "Search giveaway, organiser or reference..."
                  : "Search draw reference or organiser..."
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter records by status"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
            <option value="Processing">Processing</option>
            <option value="Completed">Completed</option>
            <option value="Failed">Failed</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div className="rgdm-table-wrap">
          {activeTab === "giveaways" ? (
            <table className="rgdm-table">
              <thead>
                <tr>
                  <th>GIVEAWAY</th>
                  <th>REFERENCE</th>
                  <th>ORGANISER</th>
                  <th>TOTAL FUNDING</th>
                  <th>RECIPIENTS</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="rgdm-empty-cell">
                      <div className="rgdm-empty">
                        <div className="rgdm-empty-icon">↗</div>
                        <h3>No random giveaway records</h3>
                        <p>
                          Verified random giveaway records will appear
                          here after the backend is connected.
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
                      <td>{record.reference}</td>
                      <td>
                        <strong>{record.organiser}</strong>
                        <small>{record.organiserId}</small>
                      </td>
                      <td>{record.amount}</td>
                      <td>{record.recipients}</td>
                      <td>
                        <span className={`rgdm-status ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="rgdm-view-btn"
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
            <table className="rgdm-table">
              <thead>
                <tr>
                  <th>DRAW REFERENCE</th>
                  <th>GIVEAWAY REFERENCE</th>
                  <th>ORGANISER</th>
                  <th>SELECTED USERS</th>
                  <th>DRAW DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="rgdm-empty-cell">
                      <div className="rgdm-empty">
                        <div className="rgdm-empty-icon">◎</div>
                        <h3>No draw records available</h3>
                        <p>
                          Completed and pending draw audit records will
                          appear here once connected to the backend.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>{record.reference}</td>
                      <td>{record.giveawayReference}</td>
                      <td>{record.organiser}</td>
                      <td>{record.selectedUsers}</td>
                      <td>{record.date}</td>
                      <td>
                        <span className={`rgdm-status ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="rgdm-view-btn"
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

        <div className="rgdm-table-footer">
          <span>
            Showing {filteredRecords.length} of {records.length} records
          </span>
          <span>Live backend connection required</span>
        </div>
      </section>

      {/* DRAW SAFETY */}

      <section className="rgdm-security-panel">
        <div className="rgdm-security-icon">!</div>
        <div>
          <h3>Random draw integrity and audit controls</h3>
          <p>
            Draws must be conducted by a trusted backend using a
            documented, auditable selection process. Each draw should
            preserve its eligibility snapshot, selection algorithm
            version, randomisation evidence, timestamp, selected
            recipient IDs and result integrity record. Administrators
            should not be able to secretly alter or rerun a completed draw.
          </p>
        </div>
      </section>

      {/* RECORD DETAILS */}

      {selectedRecord && (
        <div
          className="rgdm-modal-overlay"
          onClick={closeDetails}
        >
          <section
            className="rgdm-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rgdm-modal-title"
          >
            <div className="rgdm-modal-header">
              <div>
                <span>RECORD REVIEW</span>
                <h2 id="rgdm-modal-title">Random Giveaway Details</h2>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="rgdm-detail-list">
              {Object.entries(selectedRecord).map(([key, value]) => (
                <div key={key}>
                  <span>
                    {key.replace(/([A-Z])/g, " $1")}
                  </span>
                  <strong>{String(value ?? "Not available")}</strong>
                </div>
              ))}
            </div>

            <div className="rgdm-modal-notice">
              This is a read-only review. Draw execution, recipient
              allocation and financial adjustments require authorised
              backend operations.
            </div>

            <button
              className="rgdm-close-btn"
              type="button"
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
