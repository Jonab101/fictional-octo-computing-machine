
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./MyAllocations.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const STATUS_LABELS = {
  selected: "Selected",
  awaiting_funding: "Awaiting funding",
  pending_verification: "Pending verification",
  processing: "Processing",
  completed: "Completed",
  cancelled: "Cancelled",
  unsuccessful: "Unsuccessful",
};

const SOURCE_LABELS = {
  direct: "Direct Giveaway",
  random: "Random Giveaway",
  campaign: "Campaign",
  corporate: "Corporate Giveaway",
  sponsorship: "Sponsorship",
};

const formatMoney = (amount, currency) => {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "Amount unavailable";

  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency || ""} ${value.toLocaleString()}`;
  }
};

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function MyAllocations() {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedAllocation, setSelectedAllocation] = useState(null);

  const loadAllocations = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setAllocations([]);
        setError("Please log in to view your allocations.");
        return;
      }

      const { data, error: queryError } = await supabase
        .from("giveaway_allocations")
        .select(`
          id,
          allocation_reference,
          source_type,
          source_title,
          sender_display_name,
          amount,
          currency,
          status,
          selected_at,
          updated_at,
          description
        `)
        .eq("recipient_user_id", user.id)
        .order("selected_at", { ascending: false });

      if (queryError) throw queryError;

      setAllocations(data || []);
    } catch (err) {
      console.error("My allocations error:", err);
      setError(
        err.message ||
          "We could not load your allocations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllocations();
  }, [loadAllocations]);

  const filteredAllocations = useMemo(() => {
    const term = search.trim().toLowerCase();

    return allocations.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      const searchable = [
        item.allocation_reference,
        item.source_title,
        item.sender_display_name,
        SOURCE_LABELS[item.source_type],
        STATUS_LABELS[item.status],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && (!term || searchable.includes(term));
    });
  }, [allocations, search, statusFilter]);

  const countByStatus = (status) =>
    allocations.filter((item) => item.status === status).length;

  const activeCount = allocations.filter((item) =>
    ["selected", "awaiting_funding", "pending_verification", "processing"].includes(
      item.status
    )
  ).length;

  const completedCount = countByStatus("completed");

  const pendingAmount = allocations
    .filter((item) =>
      ["selected", "awaiting_funding", "pending_verification", "processing"].includes(
        item.status
      )
    )
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const retry = () => loadAllocations();

  return (
    <main className="alloc-page">
      <div className="alloc-container">
        <header className="alloc-header">
          <div>
            <span className="alloc-eyebrow">RECEIVING CENTRE</span>
            <h1>My Allocations</h1>
            <p>
              View giveaways you have been selected to receive and track
              their progress until distribution.
            </p>
          </div>

          <button className="alloc-refresh" onClick={retry} disabled={loading}>
            ↻ {loading ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        <section className="alloc-notice">
          <span className="alloc-notice-icon">ⓘ</span>
          <div>
            <strong>Selection does not always mean payment is complete.</strong>
            <p>
              An allocation may still be awaiting funding, verification or
              distribution. Only confirmed completed distributions should
              appear as received in your Received Giveaway history.
            </p>
          </div>
        </section>

        <section className="alloc-stats">
          <article className="alloc-stat">
            <span>Total allocations</span>
            <strong>{loading ? "—" : allocations.length}</strong>
            <small>All recorded selections</small>
          </article>

          <article className="alloc-stat">
            <span>Active allocations</span>
            <strong>{loading ? "—" : activeCount}</strong>
            <small>Still being processed</small>
          </article>

          <article className="alloc-stat">
            <span>Completed</span>
            <strong>{loading ? "—" : completedCount}</strong>
            <small>Marked as distributed</small>
          </article>

          <article className="alloc-stat">
            <span>Pending allocation value</span>
            <strong>
              {loading ? "—" : pendingAmount.toLocaleString()}
            </strong>
            <small>Combined numeric value; currencies may differ</small>
          </article>
        </section>

        <section className="alloc-list-section">
          <div className="alloc-list-heading">
            <div>
              <h2>Allocation records</h2>
              <p>Review your selection and distribution status.</p>
            </div>
          </div>

          <div className="alloc-controls">
            <input
              type="search"
              placeholder="Search title or reference..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search allocations"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="alloc-state">
              <div className="alloc-spinner" />
              <p>Loading your allocations...</p>
            </div>
          ) : error ? (
            <div className="alloc-state alloc-error">
              <strong>Unable to load allocations</strong>
              <p>{error}</p>
              <button onClick={retry}>Try again</button>
            </div>
          ) : filteredAllocations.length === 0 ? (
            <div className="alloc-empty">
              <div className="alloc-empty-icon">◎</div>
              <h3>
                {allocations.length === 0
                  ? "No allocations yet"
                  : "No matching allocations"}
              </h3>
              <p>
                {allocations.length === 0
                  ? "When you are selected for a Direct Giveaway, Random Giveaway, Campaign or Corporate Giveaway, your allocation record will appear here."
                  : "Try changing your search or status filter."}
              </p>
            </div>
          ) : (
            <div className="alloc-records">
              {filteredAllocations.map((item) => (
                <article className="alloc-record" key={item.id}>
                  <div className="alloc-record-main">
                    <div className="alloc-record-icon">🎁</div>

                    <div className="alloc-record-info">
                      <div className="alloc-record-title-row">
                        <h3>{item.source_title || "Giveaway allocation"}</h3>
                        <span
                          className={`alloc-status status-${item.status}`}
                        >
                          {STATUS_LABELS[item.status] || item.status}
                        </span>
                      </div>

                      <p className="alloc-source">
                        {SOURCE_LABELS[item.source_type] ||
                          "Giveaway distribution"}
                      </p>

                      <p className="alloc-reference">
                        Reference: {item.allocation_reference || "Not assigned"}
                      </p>

                      <p className="alloc-date">
                        Selected: {formatDate(item.selected_at)}
                      </p>
                    </div>
                  </div>

                  <div className="alloc-record-side">
                    <strong>
                      {formatMoney(item.amount, item.currency)}
                    </strong>
                    <button
                      className="alloc-details-button"
                      onClick={() => setSelectedAllocation(item)}
                    >
                      View details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="alloc-footer">
          <p>
            Need help with an allocation?{" "}
            <a href="/help-support">Contact Support</a>
          </p>
          <a href="/received-giveaway">View Received Giveaways →</a>
        </footer>
      </div>

      {selectedAllocation && (
        <div
          className="alloc-modal-backdrop"
          onClick={() => setSelectedAllocation(null)}
          role="presentation"
        >
          <section
            className="alloc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="alloc-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="alloc-modal-heading">
              <div>
                <span className="alloc-eyebrow">ALLOCATION DETAILS</span>
                <h2 id="alloc-modal-title">Your allocation</h2>
              </div>
              <button
                className="alloc-modal-close"
                onClick={() => setSelectedAllocation(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="alloc-modal-amount">
              <span>Allocated amount</span>
              <strong>
                {formatMoney(
                  selectedAllocation.amount,
                  selectedAllocation.currency
                )}
              </strong>
            </div>

            <div className="alloc-detail-list">
              <div>
                <span>Giveaway title</span>
                <strong>{selectedAllocation.source_title || "—"}</strong>
              </div>
              <div>
                <span>Type</span>
                <strong>
                  {SOURCE_LABELS[selectedAllocation.source_type] || "—"}
                </strong>
              </div>
              <div>
                <span>Allocation reference</span>
                <strong>
                  {selectedAllocation.allocation_reference || "Not assigned"}
                </strong>
              </div>
              <div>
                <span>Organiser / sender</span>
                <strong>{selectedAllocation.sender_display_name || "Not provided"}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>
                  {STATUS_LABELS[selectedAllocation.status] ||
                    selectedAllocation.status}
                </strong>
              </div>
              <div>
                <span>Selection date</span>
                <strong>{formatDate(selectedAllocation.selected_at)}</strong>
              </div>
              <div>
                <span>Last updated</span>
                <strong>{formatDate(selectedAllocation.updated_at)}</strong>
              </div>
            </div>

            {selectedAllocation.description && (
              <div className="alloc-description">
                <span>Description</span>
                <p>{selectedAllocation.description}</p>
              </div>
            )}

            <button
              className="alloc-modal-done"
              onClick={() => setSelectedAllocation(null)}
            >
              Close
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
