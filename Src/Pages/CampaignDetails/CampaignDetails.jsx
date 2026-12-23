
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./CampaignDetails.css";

const formatMoney = (amount, currency = "NGN") => {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(Number(amount || 0));
  } catch {
    return `${currency} ${Number(amount || 0).toLocaleString()}`;
  }
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

export default function CampaignDetails() {
  const { campaignId } = useParams();

  const [campaign, setCampaign] = useState(null);
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadCampaign = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/campaign?id=${encodeURIComponent(campaignId)}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Unable to load this campaign.");
        }

        if (active) {
          setCampaign(result.campaign);
          setUpdates(result.updates || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (campaignId) loadCampaign();
    else {
      setError("Campaign ID is missing.");
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [campaignId]);

  if (loading) {
    return (
      <main className="campaign-loading">
        <div className="campaign-spinner"></div>
        <p>Loading campaign details...</p>
      </main>
    );
  }

  if (error || !campaign) {
    return (
      <main className="campaign-error">
        <div className="campaign-error-icon">!</div>
        <h2>Campaign unavailable</h2>
        <p>{error || "This campaign could not be found."}</p>
        <Link to="/campaigns" className="campaign-back-button">
          Explore campaigns
        </Link>
      </main>
    );
  }

  const goal = Number(campaign.goal_amount || 0);
  const raised = Number(campaign.raised_amount || 0);
  const percentage = goal > 0
    ? Math.min((raised / goal) * 100, 100)
    : 0;

  const remaining = Math.max(goal - raised, 0);
  const currency = campaign.currency || "NGN";

  return (
    <main className="campaign-details-page">

      <div className="campaign-details-container">

        <Link to="/campaigns" className="campaign-back-link">
          ← Back to campaigns
        </Link>

        <section className="campaign-details-hero">

          <div className="campaign-cover">
            {campaign.cover_image ? (
              <img
                src={campaign.cover_image}
                alt={campaign.title}
              />
            ) : (
              <div className="campaign-no-image">
                GIVEAWAY
              </div>
            )}

            <span className="campaign-category">
              {campaign.category || "Community campaign"}
            </span>
          </div>

          <div className="campaign-heading">
            <div className="campaign-status">
              <span></span>
              Active campaign
            </div>

            <h1>{campaign.title}</h1>

            <p className="campaign-summary">
              {campaign.summary}
            </p>

            <div className="campaign-organiser">
              <div className="organiser-avatar">
                {(campaign.organiser_name || "G").charAt(0).toUpperCase()}
              </div>

              <div>
                <span>Campaign organised by</span>
                <strong>{campaign.organiser_name || "GIVEAWAY Community"}</strong>
              </div>
            </div>

            <div className="campaign-location">
              <span>⌖</span>
              {campaign.location || "Location not specified"}
            </div>
          </div>

        </section>

        <section className="campaign-details-grid">

          <div className="campaign-main-content">

            <article className="campaign-card campaign-story">
              <h2>About this campaign</h2>

              <div className="campaign-story-text">
                {campaign.story ? (
                  campaign.story.split("\n").map((paragraph, index) =>
                    paragraph.trim() ? (
                      <p key={index}>{paragraph}</p>
                    ) : null
                  )
                ) : (
                  <p>Campaign information has not yet been provided.</p>
                )}
              </div>
            </article>

            <article className="campaign-card campaign-updates">
              <div className="campaign-section-heading">
                <div>
                  <h2>Campaign updates</h2>
                  <p>News and progress shared by the organiser.</p>
                </div>

                <span className="campaign-update-count">
                  {updates.length}
                </span>
              </div>

              {updates.length === 0 ? (
                <div className="campaign-empty-updates">
                  <span>◷</span>
                  <h3>No updates yet</h3>
                  <p>
                    Updates from the campaign organiser will appear here.
                  </p>
                </div>
              ) : (
                <div className="campaign-update-list">
                  {updates.map((update) => (
                    <div className="campaign-update" key={update.id}>
                      <div className="campaign-update-dot"></div>

                      <div>
                        <span className="campaign-update-date">
                          {formatDate(update.created_at)}
                        </span>

                        <h3>{update.title}</h3>
                        <p>{update.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>

          </div>

          <aside className="campaign-sidebar">

            <div className="campaign-card campaign-funding-card">

              <span className="funding-label">Total raised</span>

              <h2>
                {formatMoney(raised, currency)}
              </h2>

              <p className="funding-goal">
                of {formatMoney(goal, currency)} goal
              </p>

              <div className="campaign-progress-track">
                <div
                  className="campaign-progress-fill"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              <div className="campaign-progress-info">
                <strong>{percentage.toFixed(1)}%</strong>
                <span>of goal reached</span>
              </div>

              <div className="campaign-funding-divider"></div>

              <div className="campaign-funding-row">
                <span>Amount raised</span>
                <strong>{formatMoney(raised, currency)}</strong>
              </div>

              <div className="campaign-funding-row">
                <span>Remaining goal</span>
                <strong>{formatMoney(remaining, currency)}</strong>
              </div>

              <div className="campaign-funding-row">
                <span>Campaign deadline</span>
                <strong>{formatDate(campaign.ends_at)}</strong>
              </div>

              <button
                className="campaign-support-button"
                type="button"
                disabled
                title="Contribution checkout has not been connected yet"
              >
                Contributions not yet available
              </button>

              <p className="campaign-payment-notice">
                Contribution checkout will become available once the
                platform's payment process is connected.
              </p>

            </div>

            <div className="campaign-card campaign-organiser-card">
              <h3>About the organiser</h3>

              <div className="organiser-profile">
                <div className="organiser-avatar organiser-avatar-large">
                  {(campaign.organiser_name || "G").charAt(0).toUpperCase()}
                </div>

                <div>
                  <strong>{campaign.organiser_name || "GIVEAWAY Community"}</strong>
                  <span>Campaign organiser</span>
                </div>
              </div>

              <p>
                This campaign is published on GIVEAWAY. Review the campaign
                information and updates before deciding whether to support it.
              </p>
            </div>

            <div className="campaign-safety-note">
              <span>ⓘ</span>
              <div>
                <strong>Stay informed</strong>
                <p>
                  Review campaign information carefully. Never send money
                  outside an officially verified platform payment process.
                </p>
              </div>
            </div>

          </aside>

        </section>

      </div>

    </main>
  );
}
