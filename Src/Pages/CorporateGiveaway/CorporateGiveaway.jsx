
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import "./CorporateGiveaway.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const initialForm = {
  companyName: "",
  registrationNumber: "",
  organisationType: "",
  contactName: "",
  email: "",
  phone: "",
  country: "Nigeria",
  title: "",
  purpose: "",
  audience: "",
  distributionMethod: "equal",
  recipientMethod: "giveaway_ids",
  recipientIds: "",
  recipientCount: "",
  currency: "NGN",
  amountPerRecipient: "",
  totalBudget: "",
  startDate: "",
  endDate: "",
  eligibility: "",
  instructions: "",
  confirmAuthority: false,
  confirmAccuracy: false,
};

const money = (amount, currency) => {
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

export default function CorporateGiveaway() {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [reference, setReference] = useState("");

  const recipientIds = useMemo(
    () =>
      form.recipientIds
        .split(/[\n,;]+/)
        .map((id) => id.trim())
        .filter(Boolean),
    [form.recipientIds]
  );

  const recipientCount = Number(form.recipientCount || 0);
  const amountPerRecipient = Number(form.amountPerRecipient || 0);
  const totalBudget = Number(form.totalBudget || 0);

  const calculatedTotal =
    form.distributionMethod === "equal"
      ? recipientCount * amountPerRecipient
      : totalBudget;

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateStepOne = () => {
    if (
      !form.companyName.trim() ||
      !form.organisationType ||
      !form.contactName.trim() ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      setError("Complete all required company and contact details.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid business email address.");
      return false;
    }

    return true;
  };

  const validateStepTwo = () => {
    if (
      !form.title.trim() ||
      !form.purpose.trim() ||
      !form.audience ||
      !form.recipientMethod
    ) {
      setError("Complete the required giveaway information.");
      return false;
    }

    if (form.recipientMethod === "giveaway_ids" && recipientIds.length === 0) {
      setError("Enter at least one GIVEAWAY ID.");
      return false;
    }

    if (
      form.recipientMethod === "recipient_list" &&
      recipientCount <= 0
    ) {
      setError("Enter the number of recipients in your list.");
      return false;
    }

    if (form.recipientMethod === "applications" && recipientCount <= 0) {
      setError("Enter the expected number of recipients.");
      return false;
    }

    if (form.distributionMethod === "equal") {
      if (amountPerRecipient <= 0) {
        setError("Enter a valid amount per recipient.");
        return false;
      }

      if (form.recipientMethod === "giveaway_ids" && recipientIds.length > 0) {
        if (
          recipientCount > 0 &&
          recipientCount !== recipientIds.length
        ) {
          setError(
            `You entered ${recipientIds.length} GIVEAWAY IDs. The recipient count must match.`
          );
          return false;
        }
      }
    } else if (totalBudget <= 0) {
      setError("Enter a valid total budget.");
      return false;
    }

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate
    ) {
      setError("The closing date cannot be earlier than the start date.");
      return false;
    }

    return true;
  };

  const nextStep = () => {
    setError("");

    if (step === 1 && !validateStepOne()) return;
    if (step === 2 && !validateStepTwo()) return;

    setStep((current) => Math.min(current + 1, 3));
  };

  const submitRequest = async () => {
    setError("");
    setSuccess("");

    if (!supabase) {
      setError(
        "The database is not configured. Add your Supabase environment variables before submitting."
      );
      return;
    }

    if (!form.confirmAuthority || !form.confirmAccuracy) {
      setError("Please confirm both declarations before submitting.");
      return;
    }

    setSubmitting(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) {
        throw new Error("Please log in to submit a corporate giveaway request.");
      }

      const count =
        form.recipientMethod === "giveaway_ids"
          ? recipientIds.length
          : recipientCount;

      const payload = {
        user_id: user.id,
        company_name: form.companyName.trim(),
        registration_number: form.registrationNumber.trim() || null,
        organisation_type: form.organisationType,
        contact_name: form.contactName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        country: form.country.trim(),
        title: form.title.trim(),
        purpose: form.purpose.trim(),
        audience: form.audience,
        distribution_method: form.distributionMethod,
        recipient_method: form.recipientMethod,
        recipient_ids:
          form.recipientMethod === "giveaway_ids" ? recipientIds : [],
        recipient_count: count,
        currency: form.currency,
        amount_per_recipient:
          form.distributionMethod === "equal"
            ? amountPerRecipient
            : null,
        total_budget: calculatedTotal,
        start_date: form.startDate || null,
        end_date: form.endDate || null,
        eligibility: form.eligibility.trim() || null,
        instructions: form.instructions.trim() || null,
        status: "pending",
      };

      const { data, error: insertError } = await supabase
        .from("corporate_giveaways")
        .insert(payload)
        .select("id")
        .single();

      if (insertError) throw insertError;

      setReference(data.id);
      setSuccess("Your corporate giveaway request has been submitted for review.");
    } catch (err) {
      setError(
        err.message || "Your request could not be submitted. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <main className="corporate-page">
        <div className="corporate-success-card">
          <div className="corporate-success-icon">✓</div>
          <span className="corporate-eyebrow">REQUEST RECEIVED</span>
          <h1>Corporate giveaway submitted</h1>
          <p>{success}</p>
          <div className="corporate-reference">
            <span>Request reference</span>
            <strong>{reference}</strong>
          </div>
          <p className="corporate-small-note">
            Your request is pending review. No payment has been collected and
            no recipients have been credited. Our review and funding process
            must be completed before distribution can begin.
          </p>
          <Link to="/dashboard" className="corporate-primary-btn">
            Return to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="corporate-page">
      <div className="corporate-container">
        <div className="corporate-breadcrumb">
          <Link to="/dashboard">Dashboard</Link>
          <span>/</span>
          <span>Corporate Giveaway</span>
        </div>

        <header className="corporate-header">
          <div>
            <span className="corporate-eyebrow">BUSINESS & ORGANISATIONS</span>
            <h1>Corporate Giveaway</h1>
            <p>
              Organise financial assistance, customer rewards, employee
              benefits and community distributions through GIVEAWAY.
            </p>
          </div>
          <div className="corporate-header-symbol">G</div>
        </header>

        <section className="corporate-intro-grid">
          <article>
            <span>01</span>
            <h3>Choose your recipients</h3>
            <p>Identify eligible people using GIVEAWAY IDs or a recipient list.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Set your distribution</h3>
            <p>Define your budget, audience and distribution instructions.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Review and distribute</h3>
            <p>Submit your request for review before funding and payout arrangements.</p>
          </article>
        </section>

        <div className="corporate-form-layout">
          <section className="corporate-form-card">
            <div className="corporate-step-heading">
              <div>
                <span>STEP {step} OF 3</span>
                <h2>
                  {step === 1 && "Company information"}
                  {step === 2 && "Giveaway details"}
                  {step === 3 && "Review and submit"}
                </h2>
              </div>
              <span className="corporate-step-count">{step}/3</span>
            </div>

            <div className="corporate-step-track">
              <div style={{ width: `${(step / 3) * 100}%` }} />
            </div>

            {error && <div className="corporate-error">{error}</div>}

            {step === 1 && (
              <div className="corporate-fields">
                <label>
                  Company or organisation name *
                  <input
                    name="companyName"
                    value={form.companyName}
                    onChange={update}
                    placeholder="Enter registered organisation name"
                    required
                  />
                </label>

                <label>
                  Registration number
                  <input
                    name="registrationNumber"
                    value={form.registrationNumber}
                    onChange={update}
                    placeholder="Company registration number (if applicable)"
                  />
                </label>

                <label>
                  Organisation type *
                  <select
                    name="organisationType"
                    value={form.organisationType}
                    onChange={update}
                    required
                  >
                    <option value="">Select organisation type</option>
                    <option value="Private company">Private company</option>
                    <option value="Public company">Public company</option>
                    <option value="Small business">Small business</option>
                    <option value="Non-profit organisation">Non-profit organisation</option>
                    <option value="Government institution">Government institution</option>
                    <option value="Association">Association</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label>
                  Authorised contact person *
                  <input
                    name="contactName"
                    value={form.contactName}
                    onChange={update}
                    placeholder="Full name"
                    required
                  />
                </label>

                <label>
                  Business email address *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="name@company.com"
                    required
                  />
                </label>

                <label>
                  Business phone number *
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="Include country code"
                    required
                  />
                </label>

                <label className="corporate-full-field">
                  Country *
                  <input
                    name="country"
                    value={form.country}
                    onChange={update}
                    required
                  />
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="corporate-fields">
                <label className="corporate-full-field">
                  Giveaway title *
                  <input
                    name="title"
                    value={form.title}
                    onChange={update}
                    placeholder="e.g. Customer Appreciation Giveaway 2027"
                    required
                  />
                </label>

                <label>
                  Target audience *
                  <select
                    name="audience"
                    value={form.audience}
                    onChange={update}
                    required
                  >
                    <option value="">Choose audience</option>
                    <option value="Customers">Customers</option>
                    <option value="Employees">Employees</option>
                    <option value="Members">Members</option>
                    <option value="Community beneficiaries">Community beneficiaries</option>
                    <option value="Selected individuals">Selected individuals</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label>
                  Recipient identification *
                  <select
                    name="recipientMethod"
                    value={form.recipientMethod}
                    onChange={update}
                  >
                    <option value="giveaway_ids">GIVEAWAY IDs</option>
                    <option value="recipient_list">Recipient list</option>
                    <option value="applications">Applications for review</option>
                  </select>
                </label>

                {form.recipientMethod === "giveaway_ids" && (
                  <label className="corporate-full-field">
                    Recipient GIVEAWAY IDs *
                    <textarea
                      name="recipientIds"
                      value={form.recipientIds}
                      onChange={update}
                      rows="5"
                      placeholder={"Enter one GIVEAWAY ID per line\nExample:\nGIVE-123456\nGIVE-789012"}
                    />
                    <small>
                      Separate IDs with a new line, comma or semicolon.
                      Duplicate IDs should be removed before submission.
                    </small>
                  </label>
                )}

                {form.recipientMethod === "recipient_list" && (
                  <div className="corporate-full-field corporate-upload-note">
                    <strong>Recipient list upload</strong>
                    <p>
                      Bulk list upload will be enabled after the secure
                      recipient import and GIVEAWAY ID verification service
                      is connected. Enter the expected number of recipients
                      below for now.
                    </p>
                    <label>
                      Expected recipient count *
                      <input
                        type="number"
                        name="recipientCount"
                        min="1"
                        value={form.recipientCount}
                        onChange={update}
                      />
                    </label>
                  </div>
                )}

                {form.recipientMethod === "applications" && (
                  <label className="corporate-full-field">
                    Expected number of recipients *
                    <input
                      type="number"
                      name="recipientCount"
                      min="1"
                      value={form.recipientCount}
                      onChange={update}
                    />
                  </label>
                )}

                <label>
                  Distribution method *
                  <select
                    name="distributionMethod"
                    value={form.distributionMethod}
                    onChange={update}
                  >
                    <option value="equal">Equal amount per recipient</option>
                    <option value="budget">Set total distribution budget</option>
                  </select>
                </label>

                <label>
                  Currency *
                  <select
                    name="currency"
                    value={form.currency}
                    onChange={update}
                  >
                    <option value="NGN">NGN - Nigerian Naira</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="GBP">GBP - British Pound</option>
                  </select>
                </label>

                {form.distributionMethod === "equal" && (
                  <label>
                    Amount per recipient *
                    <input
                      type="number"
                      name="amountPerRecipient"
                      min="1"
                      value={form.amountPerRecipient}
                      onChange={update}
                      placeholder="Enter amount"
                    />
                  </label>
                )}

                {form.distributionMethod === "budget" && (
                  <label>
                    Total distribution budget *
                    <input
                      type="number"
                      name="totalBudget"
                      min="1"
                      value={form.totalBudget}
                      onChange={update}
                      placeholder="Enter total budget"
                    />
                  </label>
                )}

                <label>
                  Planned start date
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={update}
                  />
                </label>

                <label>
                  Planned end date
                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={update}
                  />
                </label>

                <label className="corporate-full-field">
                  Eligibility requirements
                  <textarea
                    name="eligibility"
                    value={form.eligibility}
                    onChange={update}
                    rows="3"
                    placeholder="Explain who qualifies to receive this giveaway."
                  />
                </label>

                <label className="corporate-full-field">
                  Additional instructions
                  <textarea
                    name="instructions"
                    value={form.instructions}
                    onChange={update}
                    rows="3"
                    placeholder="Add any important distribution instructions."
                  />
                </label>

                <label className="corporate-full-field">
                  Purpose of the giveaway *
                  <textarea
                    name="purpose"
                    value={form.purpose}
                    onChange={update}
                    rows="4"
                    placeholder="Explain why your organisation is organising this giveaway."
                    required
                  />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="corporate-review">
                <h3>Company details</h3>
                <div className="corporate-review-row">
                  <span>Organisation</span>
                  <strong>{form.companyName}</strong>
                </div>
                <div className="corporate-review-row">
                  <span>Organisation type</span>
                  <strong>{form.organisationType}</strong>
                </div>
                <div className="corporate-review-row">
                  <span>Contact person</span>
                  <strong>{form.contactName}</strong>
                </div>
                <div className="corporate-review-row">
                  <span>Email</span>
                  <strong>{form.email}</strong>
                </div>

                <h3>Giveaway details</h3>
                <div className="corporate-review-row">
                  <span>Giveaway title</span>
                  <strong>{form.title}</strong>
                </div>
                <div className="corporate-review-row">
                  <span>Target audience</span>
                  <strong>{form.audience}</strong>
                </div>
                <div className="corporate-review-row">
                  <span>Recipient method</span>
                  <strong>
                    {form.recipientMethod === "giveaway_ids"
                      ? "GIVEAWAY IDs"
                      : form.recipientMethod === "recipient_list"
                      ? "Recipient list"
                      : "Applications for review"}
                  </strong>
                </div>
                <div className="corporate-review-row">
                  <span>Number of recipients</span>
                  <strong>
                    {form.recipientMethod === "giveaway_ids"
                      ? recipientIds.length
                      : recipientCount}
                  </strong>
                </div>
                <div className="corporate-review-row">
                  <span>Distribution method</span>
                  <strong>
                    {form.distributionMethod === "equal"
                      ? "Equal amount per recipient"
                      : "Total budget"}
                  </strong>
                </div>
                {form.distributionMethod === "equal" && (
                  <div className="corporate-review-row">
                    <span>Amount per recipient</span>
                    <strong>
                      {money(amountPerRecipient, form.currency)}
                    </strong>
                  </div>
                )}
                <div className="corporate-review-total">
                  <span>Estimated distribution amount</span>
                  <strong>{money(calculatedTotal, form.currency)}</strong>
                </div>

                <div className="corporate-declaration">
                  <label>
                    <input
                      type="checkbox"
                      name="confirmAuthority"
                      checked={form.confirmAuthority}
                      onChange={update}
                    />
                    I confirm that I am authorised to submit this request
                    on behalf of the organisation.
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="confirmAccuracy"
                      checked={form.confirmAccuracy}
                      onChange={update}
                    />
                    I confirm that the information provided is accurate
                    and that submission does not mean payment or
                    distribution has been completed.
                  </label>
                </div>
              </div>
            )}

            <div className="corporate-form-actions">
              {step > 1 && (
                <button
                  type="button"
                  className="corporate-back-btn"
                  onClick={() => {
                    setError("");
                    setStep((current) => current - 1);
                  }}
                >
                  Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  className="corporate-primary-btn"
                  onClick={nextStep}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  className="corporate-primary-btn"
                  onClick={submitRequest}
                  disabled={submitting}
                >
                  {submitting ? "Submitting request..." : "Submit corporate request"}
                </button>
              )}
            </div>
          </section>

          <aside className="corporate-sidebar">
            <div className="corporate-summary-card">
              <span className="corporate-eyebrow">GIVEAWAY SUMMARY</span>
              <h3>{form.title || "Your corporate giveaway"}</h3>
              <div className="corporate-summary-line">
                <span>Organisation</span>
                <strong>{form.companyName || "Not entered"}</strong>
              </div>
              <div className="corporate-summary-line">
                <span>Recipients</span>
                <strong>
                  {form.recipientMethod === "giveaway_ids"
                    ? recipientIds.length
                    : recipientCount || 0}
                </strong>
              </div>
              <div className="corporate-summary-line">
                <span>Currency</span>
                <strong>{form.currency}</strong>
              </div>
              <div className="corporate-summary-amount">
                <span>Estimated distribution</span>
                <strong>{money(calculatedTotal, form.currency)}</strong>
              </div>
              <p>
                This is an estimate based on the information entered. It is
                not a payment confirmation or a reserved balance.
              </p>
            </div>

            <div className="corporate-sidebar-note">
              <h3>Before you submit</h3>
              <ul>
                <li>Ensure your organisation is authorised to make the giveaway.</li>
                <li>Check recipient eligibility and GIVEAWAY IDs.</li>
                <li>Review your total distribution budget.</li>
                <li>Wait for review and funding instructions before expecting distribution.</li>
              </ul>
            </div>

            <div className="corporate-sidebar-help">
              <h3>Need assistance?</h3>
              <p>Our support team can help with your corporate request.</p>
              <Link to="/help-support">Contact support →</Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
