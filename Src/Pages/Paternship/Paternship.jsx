
import React, { useState } from "react";
import "./Partnership.css";

const initialForm = {
  organisation: "",
  organisationType: "",
  contactName: "",
  email: "",
  phone: "",
  country: "",
  partnershipType: "",
  message: ""
};

export default function Partnership() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function updateField(e) {
    setForm(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your enquiry.");
      }

      setResult({
        type: "success",
        message: "Your partnership enquiry has been received. Thank you for contacting GIVEAWAY."
      });
      setForm(initialForm);
    } catch (error) {
      setResult({
        type: "error",
        message: error.message || "Something went wrong. Please try again."
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="partnership-page">
      <header className="partnership-header">
        <a href="/" className="partnership-logo">
          <span className="partnership-logo-mark">G</span>
          GIVEAWAY
        </a>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/how-it-works">How It Works</a>
          <a href="/contact">Contact</a>
        </nav>
        <a className="partnership-header-button" href="#partnership-form">
          Become a Partner
        </a>
      </header>

      <section className="partnership-hero">
        <div>
          <span className="partnership-eyebrow">BUILDING IMPACT TOGETHER</span>
          <h1>Together, We Can <span>Make a Difference.</span></h1>
          <p>
            We welcome conversations with companies, NGOs, foundations,
            charities and organisations interested in supporting meaningful
            community initiatives through responsible collaboration.
          </p>
          <a className="partnership-primary-btn" href="#partnership-form">
            Explore Partnership
          </a>
        </div>

        <div className="partnership-hero-art">
          <div className="partnership-art-icon">🤝</div>
          <span>PARTNERSHIPS WITH PURPOSE</span>
          <h2>Stronger Together</h2>
          <p>Bringing organisations and communities together.</p>
        </div>
      </section>

      <section className="partnership-intro">
        <span className="partnership-eyebrow">OUR APPROACH</span>
        <h2>Partnerships That Put People First</h2>
        <p>
          GIVEAWAY aims to bring voluntary giving and financial assistance
          opportunities together. We are interested in working with
          organisations that value fairness, transparency and positive
          social impact.
        </p>
      </section>

      <section className="partnership-opportunities">
        <span className="partnership-eyebrow">WORK WITH US</span>
        <h2>Explore Partnership Opportunities</h2>
        <div className="partnership-grid">
          {[
            ["Corporate Partnerships", "Collaborate on social impact initiatives and responsible corporate engagement."],
            ["NGO & Non-profit Partnerships", "Explore community outreach and opportunities to support people in need."],
            ["Foundation Partnerships", "Discuss charitable programmes and structured community support."],
            ["Brand Partnerships", "Build meaningful collaborations around generosity and social impact."],
            ["Technology Partnerships", "Explore technology, infrastructure and service collaborations."],
            ["Media Partnerships", "Help raise awareness about responsible giving and community participation."]
          ].map(([title, description]) => (
            <article className="partnership-card" key={title}>
              <div className="partnership-card-symbol">✦</div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#partnership-form">Discuss this opportunity →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="partnership-values">
        <span className="partnership-eyebrow">OUR PRINCIPLES</span>
        <h2>Trust Is at the Centre of Every Partnership.</h2>
        <div className="partnership-principles">
          <p>✓ Voluntary participation without compulsory deposits.</p>
          <p>✓ No guaranteed assistance simply for registering.</p>
          <p>✓ Fair and transparent participation processes.</p>
          <p>✓ Respect for participant privacy.</p>
          <p>✓ Clear communication about agreed activities.</p>
        </div>
      </section>

      <section className="partnership-form-section" id="partnership-form">
        <div className="partnership-form-intro">
          <span className="partnership-eyebrow">LET'S START A CONVERSATION</span>
          <h2>Become a GIVEAWAY Partner</h2>
          <p>
            Tell us about your organisation and the collaboration you
            would like to discuss. Our team can review your enquiry.
          </p>
          <p className="partnership-confidential">
            Your submitted information will be handled according to the
            platform's privacy policy.
          </p>
        </div>

        <form className="partnership-form" onSubmit={handleSubmit}>
          <h3>Partnership Enquiry</h3>
          <p>Fields marked * are required.</p>

          <div className="partnership-form-grid">
            <label>
              Organisation Name *
              <input name="organisation" value={form.organisation}
                onChange={updateField} required maxLength="150" />
            </label>

            <label>
              Organisation Type *
              <select name="organisationType" value={form.organisationType}
                onChange={updateField} required>
                <option value="">Select type</option>
                <option>Company</option>
                <option>NGO / Non-profit</option>
                <option>Foundation</option>
                <option>Charity</option>
                <option>Government Agency</option>
                <option>Small Business</option>
                <option>Media Organisation</option>
                <option>Technology Company</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Contact Person *
              <input name="contactName" value={form.contactName}
                onChange={updateField} required maxLength="120" />
            </label>

            <label>
              Official Email Address *
              <input type="email" name="email" value={form.email}
                onChange={updateField} required maxLength="200" />
            </label>

            <label>
              Phone Number
              <input type="tel" name="phone" value={form.phone}
                onChange={updateField} maxLength="40" />
            </label>

            <label>
              Country *
              <input name="country" value={form.country}
                onChange={updateField} required maxLength="100" />
            </label>

            <label className="partnership-full">
              Partnership Interest *
              <select name="partnershipType" value={form.partnershipType}
                onChange={updateField} required>
                <option value="">Select partnership interest</option>
                <option>Corporate Partnership</option>
                <option>NGO / Non-profit Partnership</option>
                <option>Foundation Partnership</option>
                <option>Brand Partnership</option>
                <option>Technology Partnership</option>
                <option>Media / Awareness Partnership</option>
                <option>Sponsorship</option>
                <option>Other Collaboration</option>
              </select>
            </label>

            <label className="partnership-full">
              Tell Us About Your Proposal *
              <textarea name="message" value={form.message}
                onChange={updateField} required minLength="20"
                maxLength="5000" rows="6"
                placeholder="Describe your organisation and proposed collaboration..." />
            </label>
          </div>

          <button className="partnership-submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Partnership Enquiry →"}
          </button>

          {result && (
            <div className={`partnership-result ${result.type}`} role="status">
              {result.message}
            </div>
          )}

          <small>
            Do not include passwords, bank details or sensitive financial
            information in this form.
          </small>
        </form>
      </section>

      <footer className="partnership-footer">
        <a href="/">GIVEAWAY</a>
        <p>Give a Little. Receive Unexpectedly. Change Someone's Life.</p>
        <div>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </div>
        <small>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</small>
      </footer>
    </div>
  );
}
