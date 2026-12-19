
import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./DistributionHistory.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const SOURCES = {
  direct: "Direct Giveaway",
  random: "Random Giveaway",
  campaign: "Campaign",
  corporate: "Corporate Giveaway",
  sponsorship: "Sponsorship",
};

const STATUSES = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  partially_completed: "Partially completed",
  failed: "Failed",
  refunded: "Refunded",
  cancelled: "Cancelled",
};

const money = (amount, currency = "NGN") => {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));
  } catch {
    return `${currency} ${Number(amount || 0).toLocaleString()}`;
  }
};

const dateText = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleString();
};

export default function DistributionHistory() {
  const [records, setRecords] = useState([]);
  const [selected, setSelected] = useState(null);
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData?.user) {
        throw new Error("Please sign in to view your distribution history.");
      }

      const { data, error: queryError } = await supabase
        .from("giveaway_distributions")
        .select(`
          id,
          reference,
          source_type,
          source_title,
          total_amount,
          currency,
          per_recipient_amount,
          recipient_count,
          successful_count,
          pending_count,
          failed_count,
          refunded_amount,
          status,
          created_at
        `)
        .eq("funder_user_id", authData.user.id)
        .order("created_at", { ascending: false });

      if (queryError) throw queryError;

      setRecords(data || []);
    } catch (err) {
      setError(err.message || "Unable to load distribution history.");
    } finally {
      setLoading(false);
    }
  }

  async function openDetails(record) {
    setSelected(record);
    setRecipients([]);
    setDetailLoading(true);

    try {
      const { data, error: recipientError } = await supabase
        .from("giveaway_distribution_recipients")
        .select(`
          id,
          recipient_giveaway_id,
          recipient_display_name,
          amount,
          currency,
          status,
          transaction_reference,
          failure_reason,
          refunded_amount,
          distributed_at
        `)
        .eq("distribution_id", record.id)
        .order("created_at", { ascending: true });

      if (recipientError) throw recipientError;

      setRecipients(data || []);
    } catch (err) {
      setError(err.message || "Unable to load recipient details.");
    } finally {
      setDetailLoading(false);
    }
  }

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((record) => {
      const matchesSearch =
        !term ||
        String(record.reference || "").toLowerCase().includes(term) ||
        String(record.source_title || "").toLowerCase().includes(term) ||
        String(SOURCES[record.source_type] || record.source_type)
          .toLowerCase()
          .includes(term);

      const matchesStatus =
        statusFilter === "all" || record.status === statusFilter;

      const matchesSource =
        sourceFilter === "all" || record.source_type === sourceFilter;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [records, search, statusFilter, sourceFilter]);

  const totalsByCurrency = useMemo(() => {
    const totals = {};

    records.forEach((record) => {
      const currency = record.currency || "NGN";
      if (!totals[currency]) {
        totals[currency] = {
          total: 0,
          completed: 0,
          refunded: 0,
        };
      }

      if (["completed", "partially_completed"].includes(record.status)) {
        totals[currency].total += Number(record.total_amount || 0);
        totals[currency].completed += Number(record.total_amount || 0);
      }

      totals[currency].refunded += Number(record.refunded_amount || 0);
    });

    return totals;
  }, [records]);

  const pendingCount = records.filter((item) =>
    ["pending", "processing"].includes(item.status)
  ).length;

  const completedCount = records.filter((item) =>
    ["completed", "partially_completed"].includes(item.status)
  ).length;

  const failedCount = records.filter((item) =>
    ["failed", "cancelled"].includes(item.status)
  ).length;

  return (
    <main className="distribution-page">
      <div className="distribution-container">
        <header className="distribution-header">
          <div>
            <a href="/dashboard" className="distribution-back">
              ← Dashboard
            </a>
            <p className="distribution-eyebrow">MY GIVEAWAY ACTIVITY</p>
            <h1>Distribution History</h1>
            <p>
              Review the giveaways and financial distributions you have
              initiated across GIVEAWAY.
            </p>
          </div>

          <button
            className="distribution-refresh"
            onClick={loadHistory}
            disabled={loading}
          >
            ↻ {loading ? "Loading..." : "Refresh"}
          </button>
        </header>

        <section className="distribution-stat-grid">
          <article className="distribution-stat-card">
            <span>Total distributions</span>
            <strong>{records.length}</strong>
            <small>All recorded requests</small>
          </article>

          <article className="distribution-stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
            <small>Fully or partly completed</small>
          </article>

          <article className="distribution-stat-card">
            <span>Pending</span>
            <strong>{pendingCount}</strong>
            <small>Awaiting processing</small>
          </article>

          <article className="distribution-stat-card">
            <span>Failed / cancelled</span>
            <strong>{failedCount}</strong>
            <small>Not completed</small>
          </article>
        </section>

        <section className="distribution-total-section">
          <div className="distribution-section-heading">
            <div>
              <h2>Distribution totals</h2>
              <p>Recorded amounts grouped by currency.</p>
            </div>
          </div>

          {Object.keys(totalsByCurrency).length === 0 ? (
            <p className="distribution-empty-small">
              No distribution totals are available yet.
            </p>
          ) : (
            <div className="distribution-currency-grid">
              {Object.entries(totalsByCurrency).map(([currency, values]) => (
                <div className="distribution-currency-card" key={currency}>
                  <span>{currency} completed distribution value</span>
                  <strong>{money(values.completed, currency)}</strong>
                  <small>
                    Recorded refunds: {money(values.refunded, currency)}
                  </small>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="distribution-history-card">
          <div className="distribution-section-heading">
            <div>
              <h2>Your distributions</h2>
              <p>Search and inspect your distribution records.</p>
            </div>
            <span className="distribution-record-count">
              {filteredRecords.length} records
            </span>
          </div>

          <div className="distribution-filters">
            <input
              type="search"
              placeholder="Search title or reference..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search distributions"
            />

            <select
              value={sourceFilter}
              onChange={(event) => setSourceFilter(event.target.value)}
              aria-label="Filter by distribution type"
            >
              <option value="all">All services</option>
              {Object.entries(SOURCES).map(([key, label]) => (
                <option value={key} key={key}>{label}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              {Object.entries(STATUSES).map(([key, label]) => (
                <option value={key} key={key}>{label}</option>
              ))}
            </select>
          </div>

          {error && <div className="distribution-error">{error}</div>}

          {loading ? (
            <div className="distribution-empty">
              Loading your distribution records...
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="distribution-empty">
              <div className="distribution-empty-icon">↗</div>
              <h3>No distribution records found</h3>
              <p>
                Your completed and submitted distributions will appear here
                when they are recorded in your account.
              </p>
              <a href="/direct-giveaway">Start a Direct Giveaway</a>
            </div>
          ) : (
            <div className="distribution-table-wrap">
              <table className="distribution-table">
                <thead>
                  <tr>
                    <th>Distribution</th>
                    <th>Amount</th>
                    <th>Recipients</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <strong>{record.source_title || "Untitled distribution"}</strong>
                        <small>
                          {SOURCES[record.source_type] || record.source_type}
                        </small>
                        <small>Ref: {record.reference || "—"}</small>
                      </td>
                      <td>
                        <strong>
                          {money(record.total_amount, record.currency)}
                        </strong>
                        <small>
                          Per recipient:{" "}
                          {money(record.per_recipient_amount, record.currency)}
                        </small>
                      </td>
                      <td>
                        <strong>{record.recipient_count ?? 0}</strong>
                        <small>
                          {record.successful_count ?? 0} successful
                        </small>
                      </td>
                      <td>
                        <span className={`distribution-status ${record.status}`}>
                          {STATUSES[record.status] || record.status}
                        </span>
                      </td>
                      <td>{dateText(record.created_at)}</td>
                      <td>
                        <button
                          className="distribution-view-button"
                          onClick={() => openDetails(record)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {selected && (
          <div
            className="distribution-modal-overlay"
            onClick={() => setSelected(null)}
            role="presentation"
          >
            <section
              className="distribution-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="distribution-detail-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="distribution-modal-header">
                <div>
                  <p>Distribution record</p>
                  <h2 id="distribution-detail-title">
                    {selected.source_title || "Distribution details"}
                  </h2>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close details"
                >
                  ×
                </button>
              </div>

              <div className="distribution-detail-grid">
                <div>
                  <span>Reference</span>
                  <strong>{selected.reference || "—"}</strong>
                </div>
                <div>
                  <span>Service</span>
                  <strong>{SOURCES[selected.source_type] || selected.source_type}</strong>
                </div>
                <div>
                  <span>Total amount</span>
                  <strong>{money(selected.total_amount, selected.currency)}</strong>
                </div>
                <div>
                  <span>Per recipient</span>
                  <strong>
                    {money(selected.per_recipient_amount, selected.currency)}
                  </strong>
                </div>
                <div>
                  <span>Recipients selected</span>
                  <strong>{selected.recipient_count ?? 0}</strong>
                </div>
                <div>
                  <span>Successful</span>
                  <strong>{selected.successful_count ?? 0}</strong>
                </div>
                <div>
                  <span>Pending</span>
                  <strong>{selected.pending_count ?? 0}</strong>
                </div>
                <div>
                  <span>Failed</span>
                  <strong>{selected.failed_count ?? 0}</strong>
                </div>
                <div>
                  <span>Refunded</span>
                  <strong>{money(selected.refunded_amount, selected.currency)}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>{STATUSES[selected.status] || selected.status}</strong>
                </div>
                <div>
                  <span>Created</span>
                  <strong>{dateText(selected.created_at)}</strong>
                </div>
              </div>

              <div className="distribution-recipient-section">
                <h3>Recipient distribution records</h3>

                {detailLoading ? (
                  <p>Loading recipient records...</p>
                ) : recipients.length === 0 ? (
                  <p>
                    No individual recipient records are available for this
                    distribution yet.
                  </p>
                ) : (
                  <div className="distribution-recipient-list">
                    {recipients.map((recipient) => (
                      <div key={recipient.id} className="distribution-recipient">
                        <div>
                          <strong>
                            {recipient.recipient_display_name ||
                              "GIVEAWAY recipient"}
                          </strong>
                          <small>
                            ID: {recipient.recipient_giveaway_id || "Private"}
                          </small>
                          {recipient.failure_reason && (
                            <small className="distribution-failure-reason">
                              {recipient.failure_reason}
                            </small>
                          )}
                        </div>
                        <div>
                          <strong>
                            {money(recipient.amount, recipient.currency)}
                          </strong>
                          <span className={`distribution-status ${recipient.status}`}>
                            {STATUSES[recipient.status] || recipient.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                className="distribution-modal-close"
                onClick={() => setSelected(null)}
              >
                Close details
              </button>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
