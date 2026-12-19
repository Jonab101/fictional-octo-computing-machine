
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import "./ReceivedGiveaway.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const formatMoney = (amount, currency = "NGN") => {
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

const statusLabels = {
  completed: "Received",
  pending: "Pending",
  failed: "Failed",
  reversed: "Reversed",
};

const sourceLabels = {
  direct: "Direct Giveaway",
  random: "Random Giveaway",
  campaign: "Campaign Distribution",
  corporate: "Corporate Giveaway",
  sponsorship: "Sponsored Giveaway",
};

export default function ReceivedGiveaway() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadReceivedGiveaways() {
      if (!supabase) {
        setError("Database connection is not configured.");
        setLoading(false);
        return;
      }

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) throw authError;

        if (!user) {
          setError("Please log in to view your received giveaways.");
          setLoading(false);
          return;
        }

        const { data, error: queryError } = await supabase
          .from("received_giveaways")
          .select(
            "id, source_type, source_title, sender_display_name, amount, currency, status, transaction_reference, received_at, description"
          )
          .eq("recipient_user_id", user.id)
          .order("received_at", { ascending: false });

        if (queryError) throw queryError;

        if (active) {
          setRecords(data || []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.message || "We could not load your received giveaways."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadReceivedGiveaways();

    return () => {
      active = false;
    };
  }, []);

  const totals = useMemo(() => {
    const completed = records.filter((r) => r.status === "completed");
    const pending = records.filter((r) => r.status === "pending");
    const failed = records.filter((r) =>
      ["failed", "reversed"].includes(r.status)
    );

    const totalByCurrency = (items) =>
      items.reduce((result, item) => {
        const currency = item.currency || "NGN";
        result[currency] = (result[currency] || 0) + Number(item.amount || 0);
        return result;
      }, {});

    return {
      completedCount: completed.length,
      pendingCount: pending.length,
      failedCount: failed.length,
      completedAmounts: totalByCurrency(completed),
      pendingAmounts: totalByCurrency(pending),
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        record.source_title,
        record.sender_display_name,
        record.transaction_reference,
        sourceLabels[record.source_type],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesFilter =
        filter === "all" || record.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [records, search, filter]);

  const refreshRecords = () => window.location.reload();

  return (
    <main className="received-giveaway-page">
      <div className="received-giveaway-container">
        <header className="received-header">
          <div>
            <span className="received-eyebrow">YOUR GIVEAWAY ACTIVITY</span>
            <h1>Received Giveaway</h1>
            <p>
              View the financial assistance and gifts distributed to your
              GIVEAWAY account.
            </p>
          </div>

          <Link to="/dashboard" className="received-back-link">
            ← Dashboard
          </Link>
        </header>

        <section className="received-summary-grid">
          <article className="received-summary-card">
            <span className="received-summary-icon purple">₦</span>
            <p>Completed distributions</p>
            <strong>{totals.completedCount}</strong>
            <small>Successfully recorded as received</small>
          </article>

          <article className="received-summary-card">
            <span className="received-summary-icon orange">◷</span>
            <p>Pending distributions</p>
            <strong>{totals.pendingCount}</strong>
            <small>Awaiting completion or confirmation</small>
          </article>

          <article className="received-summary-card">
            <span className="received-summary-icon red">!</span>
            <p>Failed or reversed</p>
            <strong>{totals.failedCount}</strong>
            <small>Not counted as received</small>
          </article>
        </section>

        <section className="received-amount-section">
          <div className="received-amount-heading">
            <div>
              <h2>Amounts received</h2>
              <p>Only completed distributions are included.</p>
            </div>
          </div>

          {Object.keys(totals.completedAmounts).length === 0 ? (
            <p className="received-no-amount">
              No completed giveaway amount has been recorded yet.
            </p>
          ) : (
            <div className="received-currency-grid">
              {Object.entries(totals.completedAmounts).map(
                ([currency, amount]) => (
                  <div className="received-currency-card" key={currency}>
                    <span>{currency}</span>
                    <strong>{formatMoney(amount, currency)}</strong>
                  </div>
                )
              )}
            </div>
          )}

          {Object.keys(totals.pendingAmounts).length > 0 && (
            <div className="received-pending-note">
              <strong>Pending amounts are not yet counted as received:</strong>
              {" "}
              {Object.entries(totals.pendingAmounts)
                .map(([currency, amount]) => formatMoney(amount, currency))
                .join(" · ")}
            </div>
          )}
        </section>

        <section className="received-history-section">
          <div className="received-history-heading">
            <div>
              <h2>Giveaway history</h2>
              <p>Review each distribution made to your account.</p>
            </div>
            <span>{records.length} records</span>
          </div>

          <div className="received-toolbar">
            <div className="received-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search title, sender or reference"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter received giveaways"
            >
              <option value="all">All statuses</option>
              <option value="completed">Received</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="reversed">Reversed</option>
            </select>
          </div>

          {loading && (
            <div className="received-message">
              <div className="received-loader" />
              <p>Loading your received giveaways...</p>
            </div>
          )}

          {!loading && error && (
            <div className="received-message received-error">
              <h3>Unable to load your records</h3>
              <p>{error}</p>
              <button onClick={refreshRecords}>Try again</button>
              <Link to="/login">Go to login</Link>
            </div>
          )}

          {!loading && !error && filteredRecords.length === 0 && (
            <div className="received-empty">
              <div className="received-empty-icon">G</div>
              <h3>
                {records.length === 0
                  ? "No received giveaways yet"
                  : "No matching records"}
              </h3>
              <p>
                {records.length === 0
                  ? "When a giveaway is successfully distributed to you, its record will appear here."
                  : "Try another search term or select a different status."}
              </p>
            </div>
          )}

          {!loading && !error && filteredRecords.length > 0 && (
            <div className="received-record-list">
              {filteredRecords.map((record) => (
                <article className="received-record" key={record.id}>
                  <div className="received-record-icon">
                    {record.source_type === "corporate"
                      ? "B"
                      : record.source_type === "campaign"
                      ? "C"
                      : record.source_type === "random"
                      ? "R"
                      : "G"}
                  </div>

                  <div className="received-record-main">
                    <h3>{record.source_title || "GIVEAWAY distribution"}</h3>
                    <p>
                      {sourceLabels[record.source_type] || "Giveaway"}
                      {record.sender_display_name
                        ? ` · From ${record.sender_display_name}`
                        : ""}
                    </p>
                    <small>
                      {record.received_at
                        ? new Date(record.received_at).toLocaleString()
                        : "Date not available"}
                    </small>
                  </div>

                  <div className="received-record-amount">
                    <strong>
                      {formatMoney(record.amount, record.currency)}
                    </strong>
                    <span className={`received-status ${record.status}`}>
                      {statusLabels[record.status] || record.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedRecord(record)}
                    >
                      View details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="received-support-strip">
          <div>
            <h3>Something doesn't look right?</h3>
            <p>
              Contact support if a giveaway is missing or a distribution
              record appears incorrect.
            </p>
          </div>
          <Link to="/help-support">Get help →</Link>
        </section>
      </div>

      {selectedRecord && (
        <div
          className="received-modal-backdrop"
          onClick={() => setSelectedRecord(null)}
        >
          <section
            className="received-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="received-detail-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="received-modal-close"
              onClick={() => setSelectedRecord(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <span className="received-eyebrow">DISTRIBUTION DETAILS</span>
            <h2 id="received-detail-title">
              {selectedRecord.source_title || "Giveaway distribution"}
            </h2>

            <div className="received-detail-amount">
              {formatMoney(selectedRecord.amount, selectedRecord.currency)}
            </div>

            <div className="received-detail-row">
              <span>Source</span>
              <strong>
                {sourceLabels[selectedRecord.source_type] || "Giveaway"}
              </strong>
            </div>

            <div className="received-detail-row">
              <span>Sender</span>
              <strong>
                {selectedRecord.sender_display_name || "Not disclosed"}
              </strong>
            </div>

            <div className="received-detail-row">
              <span>Status</span>
              <strong>
                {statusLabels[selectedRecord.status] || selectedRecord.status}
              </strong>
            </div>

            <div className="received-detail-row">
              <span>Transaction reference</span>
              <strong>
                {selectedRecord.transaction_reference || "Not available"}
              </strong>
            </div>

            <div className="received-detail-row">
              <span>Date</span>
              <strong>
                {selectedRecord.received_at
                  ? new Date(selectedRecord.received_at).toLocaleString()
                  : "Not available"}
              </strong>
            </div>

            {selectedRecord.description && (
              <div className="received-detail-description">
                <span>Description</span>
                <p>{selectedRecord.description}</p>
              </div>
            )}

            <Link
              to="/help-support"
              className="received-report-link"
            >
              Report a problem with this record
            </Link>
          </section>
        </div>
      )}
    </main>
  );
}
