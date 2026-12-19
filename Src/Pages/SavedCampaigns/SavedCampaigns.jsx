
import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./SavedCampaigns.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function formatMoney(amount, currency = "NGN") {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  } catch {
    return `${currency} ${Number(amount || 0).toLocaleString()}`;
  }
}

function getProgress(raised, goal) {
  const target = Number(goal || 0);
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, (Number(raised || 0) / target) * 100));
}

export default function SavedCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    loadSavedCampaigns();
  }, []);

  async function loadSavedCampaigns() {
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData?.user) {
        throw new Error("Please sign in to view your saved campaigns.");
      }

      const { data: savedRows, error: savedError } = await supabase
        .from("saved_campaigns")
        .select("id, campaign_id, created_at")
        .eq("user_id", authData.user.id)
        .order("created_at", { ascending: false });

      if (savedError) throw savedError;

      if (!savedRows?.length) {
        setCampaigns([]);
        return;
      }

      const campaignIds = savedRows.map((item) => item.campaign_id);

      const { data: campaignRows, error: campaignError } = await supabase
        .from("campaigns")
        .select(`
          id,
          title,
          summary,
          story,
          category,
          location,
          goal_amount,
          raised_amount,
          currency,
          cover_image,
          organiser_name,
          status,
          created_at,
          ends_at
        `)
        .in("id", campaignIds)
        .eq("status", "published");

      if (campaignError) throw campaignError;

      const campaignMap = new Map(
        (campaignRows || []).map((campaign) => [campaign.id, campaign])
      );

      const orderedCampaigns = savedRows
        .map((saved) => {
          const campaign = campaignMap.get(saved.campaign_id);
          if (!campaign) return null;

          return {
            ...campaign,
            saved_record_id: saved.id,
            saved_at: saved.created_at,
          };
        })
        .filter(Boolean);

      setCampaigns(orderedCampaigns);
    } catch (err) {
      setError(err.message || "Unable to load your saved campaigns.");
    } finally {
      setLoading(false);
    }
  }

  async function removeCampaign(campaign) {
    const confirmed = window.confirm(
      `Remove "${campaign.title}" from your saved campaigns?`
    );

    if (!confirmed) return;

    setRemovingId(campaign.id);
    setError("");
    setNotice("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData?.user) {
        throw new Error("Please sign in again.");
      }

      const { error: deleteError } = await supabase
        .from("saved_campaigns")
        .delete()
        .eq("id", campaign.saved_record_id)
        .eq("user_id", authData.user.id);

      if (deleteError) throw deleteError;

      setCampaigns((current) =>
        current.filter((item) => item.id !== campaign.id)
      );

      setNotice("Campaign removed from your saved list.");
    } catch (err) {
      setError(err.message || "Unable to remove this campaign.");
    } finally {
      setRemovingId(null);
    }
  }

  const filteredCampaigns = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return campaigns;

    return campaigns.filter((campaign) =>
      [
        campaign.title,
        campaign.summary,
        campaign.category,
        campaign.location,
        campaign.organiser_name,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    );
  }, [campaigns, search]);

  return (
    <main className="saved-campaigns-page">
      <div className="saved-campaigns-container">
        <header className="saved-campaigns-header">
          <div>
            <a href="/dashboard" className="saved-campaigns-back">
              ← Back to dashboard
            </a>
            <p className="saved-campaigns-eyebrow">YOUR PERSONAL COLLECTION</p>
            <h1>Saved Campaigns</h1>
            <p>
              Keep track of campaigns you want to revisit, follow or support
              later.
            </p>
          </div>

          <a href="/campaigns" className="saved-campaigns-browse">
            Browse campaigns
          </a>
        </header>

        <section className="saved-campaigns-overview">
          <div className="saved-campaigns-overview-icon">♡</div>
          <div>
            <span>Campaigns saved</span>
            <strong>{campaigns.length}</strong>
          </div>
          <p>
            Your saved campaigns are private to your account.
          </p>
        </section>

        <section className="saved-campaigns-content">
          <div className="saved-campaigns-section-heading">
            <div>
              <h2>Your collection</h2>
              <p>Campaigns you have saved for later.</p>
            </div>
          </div>

          <div className="saved-campaigns-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search by campaign, category or location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search saved campaigns"
            />
          </div>

          {error && (
            <div className="saved-campaigns-alert error" role="alert">
              {error}
            </div>
          )}

          {notice && (
            <div className="saved-campaigns-alert success" role="status">
              {notice}
            </div>
          )}

          {loading ? (
            <div className="saved-campaigns-empty">
              Loading your saved campaigns...
            </div>
          ) : filteredCampaigns.length === 0 ? (
            <div className="saved-campaigns-empty">
              <div className="saved-campaigns-empty-icon">♡</div>
              <h3>
                {campaigns.length === 0
                  ? "You haven't saved any campaigns yet"
                  : "No matching campaigns found"}
              </h3>
              <p>
                {campaigns.length === 0
                  ? "When you find a campaign you are interested in, save it and it will appear here."
                  : "Try another search term to find a saved campaign."}
              </p>
              {campaigns.length === 0 && (
                <a href="/campaigns">Explore available campaigns</a>
              )}
            </div>
          ) : (
            <div className="saved-campaigns-grid">
              {filteredCampaigns.map((campaign) => {
                const progress = getProgress(
                  campaign.raised_amount,
                  campaign.goal_amount
                );

                return (
                  <article
                    className="saved-campaign-card"
                    key={campaign.id}
                  >
                    <div className="saved-campaign-image">
                      {campaign.cover_image ? (
                        <img
                          src={campaign.cover_image}
                          alt={campaign.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="saved-campaign-no-image">
                          GIVEAWAY
                        </div>
                      )}

                      <span className="saved-campaign-category">
                        {campaign.category || "Community campaign"}
                      </span>

                      <button
                        className="saved-campaign-remove"
                        type="button"
                        onClick={() => removeCampaign(campaign)}
                        disabled={removingId === campaign.id}
                        aria-label={`Remove ${campaign.title} from saved campaigns`}
                        title="Remove saved campaign"
                      >
                        {removingId === campaign.id ? "..." : "♥"}
                      </button>
                    </div>

                    <div className="saved-campaign-body">
                      <p className="saved-campaign-location">
                        <span>⌖</span>
                        {campaign.location || "Location not specified"}
                      </p>

                      <h3>{campaign.title}</h3>

                      <p className="saved-campaign-summary">
                        {campaign.summary ||
                          campaign.story ||
                          "View this campaign to learn more about its purpose and beneficiaries."}
                      </p>

                      <div className="saved-campaign-organiser">
                        Organised by{" "}
                        <strong>
                          {campaign.organiser_name || "GIVEAWAY organiser"}
                        </strong>
                      </div>

                      <div className="saved-campaign-progress">
                        <div className="saved-campaign-progress-labels">
                          <strong>
                            {formatMoney(
                              campaign.raised_amount,
                              campaign.currency
                            )}
                          </strong>
                          <span>
                            of{" "}
                            {formatMoney(
                              campaign.goal_amount,
                              campaign.currency
                            )}
                          </span>
                        </div>

                        <div
                          className="saved-campaign-progress-track"
                          role="progressbar"
                          aria-valuenow={Math.round(progress)}
                          aria-valuemin="0"
                          aria-valuemax="100"
                          aria-label="Campaign funding progress"
                        >
                          <div
                            className="saved-campaign-progress-fill"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <small>{Math.round(progress)}% of goal</small>
                      </div>

                      <div className="saved-campaign-card-footer">
                        <a href={`/campaign/${campaign.id}`}>
                          View campaign <span>→</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => removeCampaign(campaign)}
                          disabled={removingId === campaign.id}
                        >
                          {removingId === campaign.id
                            ? "Removing..."
                            : "Remove"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
