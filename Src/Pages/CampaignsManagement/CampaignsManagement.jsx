
import React, { useMemo, useState } from "react";
import "./CampaignsManagenent.css";

export default function AdminCampaigns() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Campaigns");

  // Connect this array to the secure backend later.
  const campaigns = [];

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const matchesSearch =
        `${campaign.title} ${campaign.organiser} ${campaign.campaignId}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All Campaigns" || campaign.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <main className="campaign-admin-page">
      <header className="campaign-admin-header">
        <div>
          <span className="campaign-admin-breadcrumb">
            ADMINISTRATION / CAMPAIGN MANAGEMENT
          </span>
          <h1>Campaign Management</h1>
          <p>
            Review, monitor and manage all GIVEAWAY campaigns.
          </p>
        </div>

        <button
          className="campaign-refresh-btn"
          type="button"
          disabled
          title="Connect the backend to refresh live campaigns"
        >
          ↻ Refresh
        </button>
      </header>

      <section className="campaign-stat-grid">
        <article className="campaign-stat-card">
          <div className="campaign-stat-top">
            <span>Total Campaigns</span>
            <div className="campaign-stat-icon blue">▤</div>
          </div>
          <strong>—</strong>
          <small>All submitted campaigns</small>
        </article>

        <article className="campaign-stat-card">
          <div className="campaign-stat-top">
            <span>Active Campaigns</span>
            <div className="campaign-stat-icon green">✓</div>
          </div>
          <strong>—</strong>
          <small>Currently running campaigns</small>
        </article>

        <article className="campaign-stat-card">
          <div className="campaign-stat-top">
            <span>Pending Reviews</span>
            <div className="campaign-stat-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Awaiting administrator review</small>
        </article>

        <article className="campaign-stat-card">
          <div className="campaign-stat-top">
            <span>Completed Campaigns</span>
            <div className="campaign-stat-icon purple">★</div>
          </div>
          <strong>—</strong>
          <small>Successfully completed</small>
        </article>
      </section>

      <section className="campaign-admin-panel">
        <div className="campaign-panel-heading">
          <div>
            <h2>All Campaigns</h2>
            <p>
              Review campaign submissions and monitor their progress.
            </p>
          </div>

          <span className="campaign-record-count">
            {filteredCampaigns.length} records
          </span>
        </div>

        <div className="campaign-toolbar">
          <div className="campaign-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search campaign, organiser or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter campaigns"
          >
            <option>All Campaigns</option>
            <option>Pending</option>
            <option>Active</option>
            <option>Completed</option>
            <option>Rejected</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className="campaign-table-wrap">
          <table className="campaign-admin-table">
            <thead>
              <tr>
                <th>CAMPAIGN</th>
                <th>CAMPAIGN ID</th>
                <th>ORGANISER</th>
                <th>BUDGET</th>
                <th>RECIPIENTS</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredCampaigns.length === 0 ? (
                <tr>
                  <td colSpan="7" className="campaign-empty-cell">
                    <div className="campaign-empty">
                      <div className="campaign-empty-icon">▤</div>
                      <h3>No campaign records available</h3>
                      <p>
                        Campaign submissions will appear here once
                        the live platform backend is connected.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>
                      <strong>{campaign.title}</strong>
                      <small>{campaign.category}</small>
                    </td>
                    <td>{campaign.campaignId}</td>
                    <td>{campaign.organiser}</td>
                    <td>{campaign.budget}</td>
                    <td>{campaign.recipients}</td>
                    <td>
                      <span
                        className={`campaign-status ${campaign.status.toLowerCase()}`}
                      >
                        {campaign.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="campaign-view-btn"
                        type="button"
                        onClick={() =>
                          window.location.href =
                            `/admin/campaigns/${campaign.id}`
                        }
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

        <div className="campaign-table-footer">
          <span>
            Showing {filteredCampaigns.length} of {campaigns.length} campaigns
          </span>
          <span>Live data connection required</span>
        </div>
      </section>

      <section className="campaign-admin-note">
        <div className="campaign-note-icon">i</div>
        <div>
          <h3>Campaign approval and monitoring</h3>
          <p>
            Campaign approval should follow identity checks,
            organiser verification, campaign-purpose review,
            beneficiary eligibility checks and funding verification.
            Approved campaigns should be monitored until distribution
            and final reporting are complete. All administrator
            decisions must be recorded in the audit log.
          </p>
        </div>
      </section>
    </main>
  );
}
