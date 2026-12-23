
import React, { useMemo, useState } from "react";
import "./CreateCampaign.css";

function CreateCampaign() {
  const [form, setForm] = useState({
    title: "",
    category: "Community Assistance",
    organiserType: "Individual",
    organiserName: "",
    location: "",
    currency: "NGN",
    targetAmount: "",
    beneficiaryCount: "",
    amountPerBeneficiary: "",
    distributionMethod: "equal",
    beneficiaryMethod: "selected",
    description: "",
    eligibility: "",
    startDate: "",
    endDate: "",
    coverImage: "",
    contactEmail: ""
  });

  const [agree, setAgree] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const symbol = form.currency === "NGN" ? "₦" : "$";

  const target = Number(form.targetAmount) || 0;
  const beneficiaryCount = Number(form.beneficiaryCount) || 0;
  const amountPerPerson = Number(form.amountPerBeneficiary) || 0;

  const calculatedDistribution = useMemo(
    () => beneficiaryCount * amountPerPerson,
    [beneficiaryCount, amountPerPerson]
  );

  const remaining = target - calculatedDistribution;

  const money = (value) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: form.currency,
      maximumFractionDigits: 2
    }).format(value || 0);

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const validate = () => {
    if (!form.title.trim() || !form.organiserName.trim()) {
      setError("Enter your campaign title and organiser name.");
      return false;
    }

    if (!form.location.trim() || !form.contactEmail.trim()) {
      setError("Enter the campaign location and contact email.");
      return false;
    }

    if (!form.description.trim() || form.description.trim().length < 40) {
      setError("Please provide a campaign description of at least 40 characters.");
      return false;
    }

    if (!form.eligibility.trim()) {
      setError("Explain who is eligible to receive assistance.");
      return false;
    }

    if (target <= 0 || beneficiaryCount <= 0 || amountPerPerson <= 0) {
      setError("Enter a valid target, beneficiary count and amount per beneficiary.");
      return false;
    }

    if (calculatedDistribution > target) {
      setError("Your planned beneficiary distribution exceeds the campaign target.");
      return false;
    }

    if (form.endDate && form.startDate && form.endDate < form.startDate) {
      setError("The campaign closing date cannot be before the start date.");
      return false;
    }

    if (!agree) {
      setError("Please confirm that the campaign information is accurate.");
      return false;
    }

    return true;
  };

  const reviewCampaign = (event) => {
    event.preventDefault();
    if (validate()) setShowReview(true);
  };

  const submitCampaign = async () => {
    setError(
      "Campaign submission is not connected to the live backend yet. No campaign has been created or published."
    );
  };

  return (
    <div className="cc-page">
      <header className="cc-header">
        <a href="/dashboard" className="cc-brand">
          <span className="cc-brand-mark">G</span>
          <span>
            <strong>GIVEAWAY</strong>
            <small>Give a Little. Change a Life.</small>
          </span>
        </a>
        <a href="/dashboard" className="cc-back">← Back to Dashboard</a>
      </header>

      <main className="cc-main">
        <div className="cc-breadcrumb">
          <a href="/dashboard">Dashboard</a>
          <span>/</span>
          <span>Create Campaign</span>
        </div>

        <section className="cc-intro">
          <div>
            <span className="cc-eyebrow">CAMPAIGN MANAGEMENT</span>
            <h1>Create a Campaign</h1>
            <p>
              Set up a financial assistance campaign for a community,
              organisation, association or group of selected beneficiaries.
              Define your purpose, funding target and distribution plan.
            </p>
          </div>
          <div className="cc-intro-icon">＋</div>
        </section>

        <div className="cc-notice">
          <span>i</span>
          <div>
            <strong>Campaign approval and funding</strong>
            <p>
              Submitting a campaign does not mean it is approved, funded or
              published. Campaign details and organiser information must be
              reviewed before distribution can take place.
            </p>
          </div>
        </div>

        <div className="cc-steps">
          <div className={`cc-step ${!showReview ? "active" : "complete"}`}>
            <span>1</span>
            <div><strong>Campaign details</strong><small>Tell us about your campaign</small></div>
          </div>
          <div className="cc-step-line"></div>
          <div className={`cc-step ${showReview ? "active" : ""}`}>
            <span>2</span>
            <div><strong>Review</strong><small>Check your information</small></div>
          </div>
          <div className="cc-step-line"></div>
          <div className="cc-step">
            <span>3</span>
            <div><strong>Submission</strong><small>Approval and publication</small></div>
          </div>
        </div>

        {!showReview ? (
          <form className="cc-layout" onSubmit={reviewCampaign}>
            <div className="cc-form-column">

              <section className="cc-card">
                <div className="cc-card-heading">
                  <span className="cc-number">01</span>
                  <h2>Campaign information</h2>
                  <p>Give your campaign a clear identity and purpose.</p>
                </div>

                <div className="cc-fields">
                  <label className="cc-field cc-full">
                    <span>CAMPAIGN TITLE *</span>
                    <input
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      placeholder="e.g. Community Financial Assistance Programme"
                      maxLength={100}
                      required
                    />
                  </label>

                  <label className="cc-field">
                    <span>CAMPAIGN CATEGORY *</span>
                    <select
                      value={form.category}
                      onChange={(e) => update("category", e.target.value)}
                    >
                      <option>Community Assistance</option>
                      <option>Education</option>
                      <option>Healthcare Assistance</option>
                      <option>Family Support</option>
                      <option>Emergency Relief</option>
                      <option>Small Business Support</option>
                      <option>Organisation Distribution</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className="cc-field">
                    <span>ORGANISER TYPE *</span>
                    <select
                      value={form.organiserType}
                      onChange={(e) => update("organiserType", e.target.value)}
                    >
                      <option>Individual</option>
                      <option>Community Leader</option>
                      <option>Registered Organisation</option>
                      <option>Association</option>
                      <option>Business</option>
                      <option>Non-profit Organisation</option>
                      <option>Government Body</option>
                    </select>
                  </label>

                  <label className="cc-field">
                    <span>ORGANISER / ORGANISATION NAME *</span>
                    <input
                      value={form.organiserName}
                      onChange={(e) => update("organiserName", e.target.value)}
                      placeholder="Enter organiser name"
                      required
                    />
                  </label>

                  <label className="cc-field">
                    <span>CAMPAIGN LOCATION *</span>
                    <input
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                      placeholder="City, State, Country"
                      required
                    />
                  </label>

                  <label className="cc-field cc-full">
                    <span>CAMPAIGN DESCRIPTION *</span>
                    <textarea
                      rows="6"
                      maxLength={3000}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      placeholder="Explain why this campaign is being organised, who it will help and how the funds will be distributed..."
                      required
                    />
                    <small>{form.description.length}/3000 characters. Minimum 40 characters.</small>
                  </label>

                  <label className="cc-field cc-full">
                    <span>ELIGIBILITY REQUIREMENTS *</span>
                    <textarea
                      rows="4"
                      maxLength={1200}
                      value={form.eligibility}
                      onChange={(e) => update("eligibility", e.target.value)}
                      placeholder="Explain who can receive assistance and what conditions beneficiaries must meet..."
                      required
                    />
                  </label>

                  <label className="cc-field">
                    <span>ORGANISER CONTACT EMAIL *</span>
                    <input
                      type="email"
                      value={form.contactEmail}
                      onChange={(e) => update("contactEmail", e.target.value)}
                      placeholder="name@example.com"
                      required
                    />
                  </label>

                  <label className="cc-field">
                    <span>COVER IMAGE URL (OPTIONAL)</span>
                    <input
                      type="url"
                      value={form.coverImage}
                      onChange={(e) => update("coverImage", e.target.value)}
                      placeholder="https://example.com/image.jpg"
                    />
                    <small>Image upload can be connected separately.</small>
                  </label>
                </div>
              </section>

              <section className="cc-card">
                <div className="cc-card-heading">
                  <span className="cc-number">02</span>
                  <h2>Funding and distribution</h2>
                  <p>Define the campaign target and intended beneficiary allocation.</p>
                </div>

                <div className="cc-fields">
                  <label className="cc-field">
                    <span>CAMPAIGN CURRENCY *</span>
                    <select
                      value={form.currency}
                      onChange={(e) => update("currency", e.target.value)}
                    >
                      <option value="NGN">Nigerian Naira (NGN)</option>
                      <option value="USD">US Dollar (USD)</option>
                    </select>
                  </label>

                  <label className="cc-field">
                    <span>TOTAL FUNDING TARGET *</span>
                    <div className="cc-money-input">
                      <span>{symbol}</span>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.targetAmount}
                        onChange={(e) => update("targetAmount", e.target.value)}
                        placeholder="Enter target"
                        required
                      />
                    </div>
                  </label>

                  <label className="cc-field">
                    <span>NUMBER OF BENEFICIARIES *</span>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={form.beneficiaryCount}
                      onChange={(e) => update("beneficiaryCount", e.target.value)}
                      placeholder="e.g. 100"
                      required
                    />
                  </label>

                  <label className="cc-field">
                    <span>AMOUNT PER BENEFICIARY *</span>
                    <div className="cc-money-input">
                      <span>{symbol}</span>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.amountPerBeneficiary}
                        onChange={(e) => update("amountPerBeneficiary", e.target.value)}
                        placeholder="Enter amount"
                        required
                      />
                    </div>
                  </label>

                  <label className="cc-field">
                    <span>DISTRIBUTION METHOD</span>
                    <select
                      value={form.distributionMethod}
                      onChange={(e) => update("distributionMethod", e.target.value)}
                    >
                      <option value="equal">Equal amount for each beneficiary</option>
                      <option value="individual">Different amounts (managed list)</option>
                    </select>
                  </label>

                  <label className="cc-field">
                    <span>BENEFICIARY IDENTIFICATION</span>
                    <select
                      value={form.beneficiaryMethod}
                      onChange={(e) => update("beneficiaryMethod", e.target.value)}
                    >
                      <option value="selected">Selected GIVEAWAY IDs</option>
                      <option value="upload">Upload beneficiary list later</option>
                      <option value="application">Collect applications for review</option>
                    </select>
                  </label>
                </div>

                <div className="cc-allocation-box">
                  <div>
                    <span>PLANNED BENEFICIARY DISTRIBUTION</span>
                    <strong>{money(calculatedDistribution)}</strong>
                    <small>
                      {beneficiaryCount || 0} beneficiaries × {money(amountPerPerson)}
                    </small>
                  </div>
                  <div className="cc-allocation-balance">
                    <span>Target difference</span>
                    <strong className={remaining < 0 ? "negative" : ""}>
                      {money(remaining)}
                    </strong>
                    <small>
                      {remaining < 0 ? "Distribution exceeds target" : "Unallocated target amount"}
                    </small>
                  </div>
                </div>
              </section>

              <section className="cc-card">
                <div className="cc-card-heading">
                  <span className="cc-number">03</span>
                  <h2>Campaign schedule</h2>
                  <p>Set the planned campaign period.</p>
                </div>

                <div className="cc-fields">
                  <label className="cc-field">
                    <span>CAMPAIGN START DATE</span>
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={(e) => update("startDate", e.target.value)}
                    />
                  </label>

                  <label className="cc-field">
                    <span>CAMPAIGN CLOSING DATE</span>
                    <input
                      type="date"
                      min={form.startDate || undefined}
                      value={form.endDate}
                      onChange={(e) => update("endDate", e.target.value)}
                    />
                  </label>
                </div>
              </section>

              <label className="cc-confirm">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    setError("");
                  }}
                />
                <span>
                  I confirm that the information provided is accurate, that
                  I am authorised to organise this campaign, and that
                  beneficiary selection and distribution will follow
                  GIVEAWAY's rules and applicable laws.
                </span>
              </label>

              {error && <div className="cc-error" role="alert">{error}</div>}

              <div className="cc-actions">
                <a href="/dashboard" className="cc-cancel">Cancel</a>
                <button type="submit" className="cc-primary">
                  Review Campaign <span>→</span>
                </button>
              </div>
            </div>

            <aside className="cc-summary">
              <span className="cc-summary-label">CAMPAIGN OVERVIEW</span>
              <h2>Your campaign plan</h2>

              <div className="cc-summary-row">
                <span>Category</span>
                <strong>{form.category}</strong>
              </div>
              <div className="cc-summary-row">
                <span>Organiser</span>
                <strong>{form.organiserType}</strong>
              </div>
              <div className="cc-summary-row">
                <span>Beneficiaries</span>
                <strong>{beneficiaryCount || 0}</strong>
              </div>
              <div className="cc-summary-row">
                <span>Funding target</span>
                <strong>{money(target)}</strong>
              </div>

              <div className="cc-summary-total">
                <span>Planned distribution</span>
                <strong>{money(calculatedDistribution)}</strong>
              </div>

              <div className="cc-summary-note">
                <span>i</span>
                <p>
                  These are the amounts you plan to distribute. They are not
                  confirmed funds or completed payments.
                </p>
              </div>

              <div className="cc-summary-security">
                <strong>Campaign review</strong>
                <p>
                  Your campaign must pass organiser, campaign and
                  distribution checks before publication and processing.
                </p>
              </div>
            </aside>
          </form>
        ) : (
          <section className="cc-review-card">
            <div className="cc-card-heading">
              <span className="cc-number">04</span>
              <h2>Review your campaign</h2>
              <p>Check the information before submitting it for review.</p>
            </div>

            <div className="cc-review-title">
              <span>CAMPAIGN TITLE</span>
              <strong>{form.title}</strong>
              <small>{form.category} · {form.location}</small>
            </div>

            <div className="cc-review-grid">
              <div><span>Organiser</span><strong>{form.organiserName}</strong></div>
              <div><span>Organiser type</span><strong>{form.organiserType}</strong></div>
              <div><span>Funding target</span><strong>{money(target)}</strong></div>
              <div><span>Beneficiaries</span><strong>{beneficiaryCount}</strong></div>
              <div><span>Amount per beneficiary</span><strong>{money(amountPerPerson)}</strong></div>
              <div><span>Planned distribution</span><strong>{money(calculatedDistribution)}</strong></div>
              <div><span>Distribution method</span><strong>{form.distributionMethod === "equal" ? "Equal distribution" : "Individual amounts"}</strong></div>
              <div><span>Beneficiary identification</span><strong>{form.beneficiaryMethod === "selected" ? "Selected GIVEAWAY IDs" : form.beneficiaryMethod === "upload" ? "Upload list later" : "Applications for review"}</strong></div>
              <div><span>Start date</span><strong>{form.startDate || "Not specified"}</strong></div>
              <div><span>Closing date</span><strong>{form.endDate || "Not specified"}</strong></div>
              <div><span>Contact email</span><strong>{form.contactEmail}</strong></div>
            </div>

            <div className="cc-review-description">
              <strong>Campaign description</strong>
              <p>{form.description}</p>
              <strong>Eligibility requirements</strong>
              <p>{form.eligibility}</p>
            </div>

            {error && <div className="cc-error" role="alert">{error}</div>}

            <div className="cc-actions">
              <button
                type="button"
                className="cc-cancel"
                onClick={() => {
                  setShowReview(false);
                  setError("");
                }}
              >
                ← Edit Campaign
              </button>
              <button
                type="button"
                className="cc-primary"
                disabled={submitting}
                onClick={submitCampaign}
              >
                {submitting ? "Submitting..." : "Submit for Review"} <span>→</span>
              </button>
            </div>
          </section>
        )}

        <footer className="cc-footer">
          <span>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</span>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/help-support">Help & Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default CreateCampaign;
