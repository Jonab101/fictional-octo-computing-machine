
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import "./ManageCampaign.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const money = (amount, currency = "NGN") => {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  } catch {
    return `${currency} ${Number(amount || 0).toLocaleString()}`;
  }
};

const statusText = {
  pending: "Pending review",
  published: "Published",
  completed: "Completed",
  rejected: "Rejected",
  draft: "Draft",
};

export default function ManageCampaign() {
  const { campaignId } = useParams();
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState(null);
  const [form, setForm] = useState({});
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [updateForm, setUpdateForm] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    let active = true;

    async function loadCampaign() {
      if (!supabase) {
        setError("Supabase is not configured. Please add your database environment variables.");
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
          navigate("/login");
          return;
        }

        const { data, error: campaignError } = await supabase
          .from("campaigns")
          .select("*")
          .eq("id", campaignId)
          .eq("organiser_id", user.id)
          .single();

        if (campaignError) throw campaignError;

        const { data: updateData, error: updateError } = await supabase
          .from("campaign_updates")
          .select("id, title, content, is_published, created_at")
          .eq("campaign_id", campaignId)
          .order("created_at", { ascending: false });

        if (updateError) throw updateError;

        if (active) {
          setCampaign(data);
          setForm({
            title: data.title || "",
            summary: data.summary || "",
            story: data.story || "",
            category: data.category || "",
            location: data.location || "",
            goal_amount: data.goal_amount ?? "",
            currency: data.currency || "NGN",
            cover_image: data.cover_image || "",
            ends_at: data.ends_at
              ? data.ends_at.slice(0, 10)
              : "",
          });
          setUpdates(updateData || []);
        }
      } catch (err) {
        if (active) {
          setError(
            err.message ||
            "Unable to load this campaign. Check that it belongs to your account."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCampaign();

    return () => {
      active = false;
    };
  }, [campaignId, navigate]);

  const changeField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const saveCampaign = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!supabase || !campaign) return;

    if (!form.title.trim() || !form.summary.trim()) {
      setError("Please provide a campaign title and summary.");
      return;
    }

    if (Number(form.goal_amount) <= 0) {
      setError("The campaign target must be greater than zero.");
      return;
    }

    setSaving(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("Please log in again.");

      const changes = {
        title: form.title.trim(),
        summary: form.summary.trim(),
        story: form.story.trim(),
        category: form.category,
        location: form.location.trim(),
        goal_amount: Number(form.goal_amount),
        currency: form.currency,
        cover_image: form.cover_image.trim() || null,
        ends_at: form.ends_at || null,
      };

      const { data, error: saveError } = await supabase
        .from("campaigns")
        .update(changes)
        .eq("id", campaignId)
        .eq("organiser_id", user.id)
        .select()
        .single();

      if (saveError) throw saveError;

      setCampaign(data);
      setSuccess("Your campaign details have been updated.");
    } catch (err) {
      setError(err.message || "Campaign changes could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  const publishUpdate = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!updateForm.title.trim() || !updateForm.content.trim()) {
      setError("Enter both an update title and message.");
      return;
    }

    setPosting(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("Please log in again.");

      const { data, error: insertError } = await supabase
        .from("campaign_updates")
        .insert({
          campaign_id: campaignId,
          title: updateForm.title.trim(),
          content: updateForm.content.trim(),
          is_published: false,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setUpdates((previous) => [data, ...previous]);
      setUpdateForm({ title: "", content: "" });
      setSuccess("Your update has been saved as a draft for review.");
    } catch (err) {
      setError(err.message || "The campaign update could not be saved.");
    } finally {
      setPosting(false);
    }
  };

  if (loading) {
    return (
      <main className="manage-campaign-page">
        <div className="manage-loading">Loading campaign management...</div>
      </main>
    );
  }

  if (!campaign) {
    return (
      <main className="manage-campaign-page">
        <div className="manage-not-found">
          <h2>Campaign unavailable</h2>
          <p>{error || "This campaign could not be found."}</p>
          <Link to="/my-campaigns">Back to My Campaigns</Link>
        </div>
      </main>
    );
  }

  const raised = Number(campaign.raised_amount || 0);
  const target = Number(campaign.goal_amount || 0);
  const progress = target > 0
    ? Math.min((raised / target) * 100, 100)
    : 0;

  return (
    <main className="manage-campaign-page">
      <div className="manage-campaign-container">

        <div className="manage-back-row">
          <Link to="/my-campaigns">← Back to My Campaigns</Link>
          <span>Campaign Management</span>
        </div>

        <header className="manage-campaign-header">
          <div>
            <span className="manage-eyebrow">ORGANISER CENTRE</span>
            <h1>Manage Campaign</h1>
            <p>Update your campaign information and monitor its activity.</p>
          </div>

          <span className={`manage-status ${campaign.status}`}>
            {statusText[campaign.status] || campaign.status}
          </span>
        </header>

        {error && (
          <div className="manage-alert error">{error}</div>
        )}

        {success && (
          <div className="manage-alert success">{success}</div>
        )}

        <section className="manage-overview">
          <div className="manage-overview-heading">
            <div>
              <span>CAMPAIGN OVERVIEW</span>
              <h2>{campaign.title}</h2>
              <p>{campaign.location || "Location not specified"}</p>
            </div>
            <Link to={`/campaign/${campaign.id}`}>
              View public campaign ↗
            </Link>
          </div>

          <div className="manage-financial-grid">
            <div>
              <span>Amount raised</span>
              <strong>{money(raised, campaign.currency)}</strong>
            </div>
            <div>
              <span>Fundraising target</span>
              <strong>{money(target, campaign.currency)}</strong>
            </div>
            <div>
              <span>Progress</span>
              <strong>{progress.toFixed(0)}%</strong>
            </div>
          </div>

          <div className="manage-progress-track">
            <div
              className="manage-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="manage-progress-note">
            Progress is based on the amount recorded in your campaign database.
          </p>
        </section>

        <section className="manage-section">
          <div className="manage-section-heading">
            <div>
              <h2>Edit campaign information</h2>
              <p>Keep your campaign details accurate and up to date.</p>
            </div>
          </div>

          <form onSubmit={saveCampaign} className="manage-form">
            <label>
              Campaign title
              <input
                name="title"
                value={form.title || ""}
                onChange={changeField}
                maxLength={120}
                required
              />
            </label>

            <label>
              Campaign category
              <select
                name="category"
                value={form.category || ""}
                onChange={changeField}
              >
                <option value="">Select category</option>
                <option value="Financial Assistance">Financial Assistance</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Community Support">Community Support</option>
                <option value="Emergency Relief">Emergency Relief</option>
                <option value="Business Support">Business Support</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              Campaign location
              <input
                name="location"
                value={form.location || ""}
                onChange={changeField}
                placeholder="City, country"
              />
            </label>

            <label>
              Campaign currency
              <select
                name="currency"
                value={form.currency || "NGN"}
                onChange={changeField}
              >
                <option value="NGN">NGN - Nigerian Naira</option>
                <option value="USD">USD - US Dollar</option>
                <option value="GBP">GBP - British Pound</option>
              </select>
            </label>

            <label>
              Fundraising target
              <input
                type="number"
                name="goal_amount"
                value={form.goal_amount ?? ""}
                onChange={changeField}
                min="1"
                required
              />
            </label>

            <label>
              Campaign closing date
              <input
                type="date"
                name="ends_at"
                value={form.ends_at || ""}
                onChange={changeField}
              />
            </label>

            <label className="manage-full-field">
              Short campaign summary
              <textarea
                name="summary"
                value={form.summary || ""}
                onChange={changeField}
                rows="3"
                maxLength={500}
                required
              />
            </label>

            <label className="manage-full-field">
              Full campaign story
              <textarea
                name="story"
                value={form.story || ""}
                onChange={changeField}
                rows="7"
                placeholder="Explain the purpose of this campaign..."
              />
            </label>

            <label className="manage-full-field">
              Campaign cover image URL
              <input
                type="url"
                name="cover_image"
                value={form.cover_image || ""}
                onChange={changeField}
                placeholder="https://example.com/image.jpg"
              />
            </label>

            <div className="manage-form-footer">
              <button type="submit" disabled={saving}>
                {saving ? "Saving changes..." : "Save campaign changes"}
              </button>
            </div>
          </form>
        </section>

        <section className="manage-section">
          <div className="manage-section-heading">
            <div>
              <h2>Beneficiary management</h2>
              <p>
                Manage the people who are eligible to receive assistance
                through this campaign.
              </p>
            </div>
          </div>

          <div className="manage-feature-notice">
            <strong>Beneficiary management is not connected yet.</strong>
            <p>
              A dedicated beneficiary database and GIVEAWAY ID verification
              workflow must be connected before you can add, approve or
              distribute funds to beneficiaries here.
            </p>
          </div>
        </section>

        <section className="manage-section">
          <div className="manage-section-heading">
            <div>
              <h2>Distribution tracking</h2>
              <p>Monitor beneficiary payments and distribution records.</p>
            </div>
          </div>

          <div className="manage-feature-notice">
            <strong>Distribution records are not connected yet.</strong>
            <p>
              Actual distribution statuses will appear here after the
              payment provider, beneficiary records and payout verification
              system are integrated.
            </p>
          </div>
        </section>

        <section className="manage-section">
          <div className="manage-section-heading">
            <div>
              <h2>Campaign updates</h2>
              <p>Write updates to keep supporters informed about progress.</p>
            </div>
          </div>

          <form className="manage-update-form" onSubmit={publishUpdate}>
            <label>
              Update title
              <input
                value={updateForm.title}
                onChange={(e) =>
                  setUpdateForm({
                    ...updateForm,
                    title: e.target.value,
                  })
                }
                placeholder="e.g. Campaign progress update"
                required
              />
            </label>

            <label>
              Update message
              <textarea
                value={updateForm.content}
                onChange={(e) =>
                  setUpdateForm({
                    ...updateForm,
                    content: e.target.value,
                  })
                }
                rows="4"
                placeholder="Share the latest campaign news..."
                required
              />
            </label>

            <button type="submit" disabled={posting}>
              {posting ? "Saving update..." : "Save update as draft"}
            </button>
          </form>

          <div className="manage-updates-list">
            <h3>Previous updates</h3>

            {updates.length === 0 ? (
              <p className="manage-muted">No campaign updates have been added.</p>
            ) : (
              updates.map((item) => (
                <article className="manage-update-item" key={item.id}>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.content}</p>
                    <small>
                      {item.created_at
                        ? new Date(item.created_at).toLocaleString()
                        : ""}
                    </small>
                  </div>
                  <span className={item.is_published ? "update-live" : "update-draft"}>
                    {item.is_published ? "Published" : "Draft"}
                  </span>
                </article>
              ))
            )}
          </div>
        </section>

        <section className="manage-section manage-important-section">
          <h2>Campaign status and important actions</h2>
          <p>
            Your campaign status is controlled by the platform's review and
            administration process. Organisers cannot approve, reject or
            mark their own campaigns as completed.
          </p>
          <div className="manage-action-links">
            <Link to="/help-support">Request campaign assistance</Link>
            <Link to="/my-campaigns">Return to My Campaigns</Link>
          </div>
        </section>

      </div>
    </main>
  );
}
