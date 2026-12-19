
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import "./MyCampaigns.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const formatMoney = (amount, currency = "NGN") => {
  const value = Number(amount || 0);

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString()}`;
  }
};

const statusLabels = {
  pending: "Pending review",
  published: "Published",
  completed: "Completed",
  rejected: "Rejected",
  draft: "Draft",
};

function MyCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let active = true;

    async function loadCampaigns() {
      if (!supabase) {
        setError(
          "Database connection is not configured. Add your Supabase environment variables to load your campaigns."
        );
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
          setError("Please log in to view your campaigns.");
          setLoading(false);
          return;
        }

        const { data, error: queryError } = await supabase
          .from("campaigns")
          .select(
            "id, title, summary, category, location, goal_amount, raised_amount, currency, cover_image, organiser_name, status, created_at, ends_at"
          )
          .eq("organiser_id", user.id)
          .order("created_at", { ascending: false });

        if (queryError) throw queryError;

        if (active) {
          setCampaigns(data || []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.message ||
              "We could not load your campaigns. Please try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCampaigns();

    return () => {
      active = false;
    };
  }, []);

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const matchesSearch =
        `${campaign.title || ""} ${campaign.category || ""} ${campaign.location || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || campaign.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [campaigns, search, filter]);

  const counts = useMemo(() => ({
    total: campaigns.length,
    published: campaigns.filter((c) => c.status === "published").length,
    pending: campaigns.filter((c) => c.status === "pending").length,
    completed: campaigns.filter((c) => c.status === "completed").length,
  }), [campaigns]);

  const refreshCampaigns = () => window.location.reload();

  return (
    <main className="my-campaigns-page">
      <div className="my-campaigns-container">
        <header className="my-campaigns-header">
          <div>
            <span className="my-campaigns-eyebrow">ORGANISER CENTRE</span>
            <h1>My Campaigns</h1>
            <p>
              Create, monitor and manage the campaigns you organise on
              GIVEAWAY.
            </p>
          </div>

          <Link to="/campaign/create" className="campaign-create-btn">
            <span>＋</span> Create Campaign
          </Link>
        </header>

        <section className="campaign-stats">
          <article className="campaign-stat-card">
            <span className="stat-icon">▤</span>
            <p>Total campaigns</p>
            <strong>{counts.total}</strong>
          </article>

          <article className="campaign-stat-card">
            <span className="stat-icon green">✓</span>
            <p>Published</p>
            <strong>{counts.published}</strong>
          </article>

          <article className="campaign-stat-card">
            <span className="stat-icon orange">◷</span>
            <p>Pending review</p>
            <strong>{counts.pending}</strong>
          </article>

          <article className="campaign-stat-card">
            <span className="stat-icon purple">★</span>
            <p>Completed</p>
            <strong>{counts.completed}</strong>
          </article>
        </section>

        <section className="campaign-management">
          <div className="campaign-section-heading">
            <div>
              <h2>Your campaigns</h2>
              <p>View the status and progress of your campaigns.</p>
            </div>
          </div>

          <div className="campaign-toolbar">
            <div className="campaign-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search by campaign name, category or location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter campaigns by status"
            >
              <option value="all">All campaigns</option>
              <option value="draft">Draft</option>
              <option value="pending">Pending review</option>
              <option value="published">Published</option>
              <option value="completed">Completed</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {loading && (
            <div className="campaign-message">
              <div className="campaign-loader" />
              <p>Loading your campaigns...</p>
            </div>
          )}

          {!loading && error && (
            <div className="campaign-message campaign-error">
              <span>!</span>
              <h3>Unable to load campaigns</h3>
              <p>{error}</p>
              <button onClick={refreshCampaigns}>Try again</button>
              <Link to="/login">Go to login</Link>
            </div>
          )}

          {!loading && !error && filteredCampaigns.length === 0 && (
            <div className="campaign-empty">
              <div className="campaign-empty-icon">▤</div>
              <h3>
                {campaigns.length === 0
                  ? "You haven't created a campaign yet"
                  : "No campaigns found"}
              </h3>
              <p>
                {campaigns.length === 0
                  ? "When you create a campaign, it will appear here so you can monitor and manage it."
                  : "Try another search term or change the status filter."}
              </p>
              {campaigns.length === 0 && (
                <Link to="/campaign/create" className="campaign-create-btn">
                  Create your first campaign
                </Link>
              )}
            </div>
          )}

          {!loading && !error && filteredCampaigns.length > 0 && (
            <div className="campaign-list">
              {filteredCampaigns.map((campaign) => {
                const goal = Number(campaign.goal_amount || 0);
                const raised = Number(campaign.raised_amount || 0);
                const progress =
                  goal > 0
                    ? Math.min((raised / goal) * 100, 100)
                    : 0;

                const status = campaign.status || "pending";

                return (
                  <article className="my-campaign-card" key={campaign.id}>
                    <div className="my-campaign-image">
                      {campaign.cover_image ? (
                        <img
                          src={campaign.cover_image}
                          alt={campaign.title}
                        />
                      ) : (
                        <div className="campaign-image-placeholder">G</div>
                      )}
                    </div>

                    <div className="my-campaign-content">
                      <div className="my-campaign-topline">
                        <span className="campaign-category">
                          {campaign.category || "General"}
                        </span>
                        <span className={`campaign-status ${status}`}>
                          {statusLabels[status] || status}
                        </span>
                      </div>

                      <h3>{campaign.title}</h3>
                      <p className="my-campaign-summary">
                        {campaign.summary ||
                          "No campaign summary has been added."}
                      </p>

                      <div className="my-campaign-meta">
                        {campaign.location && (
                          <span>⌖ {campaign.location}</span>
                        )}
                        <span>
                          Created{" "}
                          {campaign.created_at
                            ? new Date(campaign.created_at).toLocaleDateString()
                            : "—"}
                        </span>
                      </div>

                      <div className="campaign-progress-area">
                        <div className="campaign-progress-labels">
                          <span>Amount raised</span>
                          <strong>
                            {formatMoney(raised, campaign.currency)}
                          </strong>
                        </div>

                        <div className="campaign-progress-track">
                          <div
                            className="campaign-progress-fill"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <div className="campaign-progress-footer">
                          <span>{progress.toFixed(0)}% of goal</span>
                          <span>
                            Goal:{" "}
                            {formatMoney(goal, campaign.currency)}
                          </span>
                        </div>
                      </div>

                      <div className="my-campaign-actions">
                        <Link to={`/campaign/${campaign.id}`}>
                          View campaign
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="campaign-help-strip">
          <div>
            <h3>Need help managing a campaign?</h3>
            <p>Contact our support team if you need assistance.</p>
          </div>
          <Link to="/help-support">Contact support →</Link>
        </section>
      </div>
    </main>
  );
}

export default MyCampaigns;
