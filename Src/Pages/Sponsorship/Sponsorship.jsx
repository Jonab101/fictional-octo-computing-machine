
import React, { useState } from "react";
import "./Sponsorship.css";

const initialForm = {
  sponsorName: "",
  sponsorType: "",
  contactName: "",
  email: "",
  phone: "",
  country: "",
  sponsorshipType: "",
  budget: "",
  message: ""
};

export default function Sponsorship() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function updateField(e) {
    setForm(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }

  async function submitEnquiry(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/sponsorship", {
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
        message: "Your sponsorship enquiry has been received. Thank you for your interest in supporting GIVEAWAY."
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

  const opportunities = [
    {
      number: "01",
      title: "Corporate Sponsorship",
      description: "For companies interested in supporting responsible giving and community-focused initiatives."
    },
    {
      number: "02",
      title: "Programme Sponsorship",
      description: "Support specific GIVEAWAY programmes and initiatives through a clearly agreed sponsorship arrangement."
    },
    {
      number: "03",
      title: "Community Impact Sponsorship",
      description: "Explore sponsorship opportunities focused on communities and people facing financial difficulties."
    },
    {
      number: "04",
      title: "Campaign Sponsorship",
      description: "Support awareness campaigns and initiatives that encourage generosity and responsible participation."
    },
    {
      number: "05",
      title: "Technology Sponsorship",
      description: "Contribute technology, infrastructure, professional services or technical resources."
    },
    {
      number: "06",
      title: "Individual Sponsorship",
      description: "Individuals and philanthropists can express interest in supporting agreed initiatives."
    }
  ];

  return (
    <div className="sponsorship-page">
      <header className="sponsorship-header">
        <a href="/" className="sponsorship-logo">
          <span>G</span> GIVEAWAY
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/how-it-works">How It Works</a>
          <a href="/partnership">Partnership</a>
          <a href="/contact">Contact</a>
        </nav>

        <a href="#sponsorship-form" className="sponsorship-header-button">
          Become a Sponsor
        </a>
      </header>

      <main>
        <section className="sponsorship-hero">
          <div className="sponsorship-hero-content">
            <span className="sponsorship-eyebrow">SUPPORT MEANINGFUL CHANGE</span>

            <h1>
              Your Support Can
              <span> Make an Impact.</span>
            </h1>

            <p>
              Become a GIVEAWAY sponsor and explore opportunities to
              support initiatives that encourage generosity, financial
              assistance and positive community impact.
            </p>

            <div className="sponsorship-actions">
              <a href="#sponsorship-form" className="sponsorship-primary">
                Become a Sponsor
              </a>
              <a href="#opportunities" className="sponsorship-secondary">
                Explore Opportunities →
              </a>
            </div>

            <div className="sponsorship-hero-note">
              <span>✓</span>
              Sponsorship arrangements are subject to review and agreement.
            </div>
          </div>

          <div className="sponsorship-hero-visual">
            <div className="sponsorship-visual-card">
              <div className="sponsorship-visual-icon">♡</div>
              <span>THE POWER OF GIVING</span>
              <h2>Support With Purpose</h2>
              <p>
                Helping create opportunities for generosity and community support.
              </p>
              <div className="sponsorship-visual-line"></div>
              <small>GIVEAWAY — Give a Little. Change Someone's Life.</small>
            </div>
          </div>
        </section>

        <section className="sponsorship-intro">
          <span className="sponsorship-eyebrow">WHY SPONSOR GIVEAWAY?</span>
          <h2>Be Part of Something Meaningful</h2>
          <p>
            Sponsorship can help support the development of responsible
            giving initiatives, platform operations, community engagement
            and other agreed activities. We welcome organisations and
            individuals interested in exploring these opportunities.
          </p>
        </section>

        <section className="sponsorship-opportunities" id="opportunities">
          <div className="sponsorship-section-heading">
            <span className="sponsorship-eyebrow">SPONSORSHIP CATEGORIES</span>
            <h2>Ways to Support GIVEAWAY</h2>
            <p>
              Different sponsors can contribute different resources.
              Explore the opportunities below and tell us what interests you.
            </p>
          </div>

          <div className="sponsorship-grid">
            {opportunities.map(item => (
              <article className="sponsorship-card" key={item.number}>
                <span className="sponsorship-card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="#sponsorship-form">Make an enquiry →</a>
              </article>
            ))}
          </div>
        </section>

        <section className="sponsorship-benefits">
          <div className="sponsorship-benefits-heading">
            <span className="sponsorship-eyebrow">SPONSORSHIP VALUE</span>
            <h2>Support That Creates Shared Value</h2>
            <p>
              Every sponsorship should have clear objectives, responsibilities
              and agreed outcomes.
            </p>
          </div>

          <div className="sponsorship-benefit-grid">
            <article>
              <span>◎</span>
              <h3>Social Impact</h3>
              <p>Support initiatives intended to make a positive difference in communities.</p>
            </article>
            <article>
              <span>◇</span>
              <h3>Brand Recognition</h3>
              <p>Where agreed, sponsors may receive appropriate recognition for their support.</p>
            </article>
            <article>
              <span>↗</span>
              <h3>Shared Objectives</h3>
              <p>Collaborate around clearly defined sponsorship goals and activities.</p>
            </article>
            <article>
              <span>✓</span>
              <h3>Transparency</h3>
              <p>Discuss how sponsorship resources will be used and how agreed outcomes will be reported.</p>
            </article>
          </div>
        </section>

        <section className="sponsorship-commitment">
          <div>
            <span className="sponsorship-eyebrow">OUR COMMITMENT</span>
            <h2>Responsible Sponsorship. Clear Expectations.</h2>
            <p>
              GIVEAWAY aims to build sponsorship relationships around
              honesty, accountability and responsible use of resources.
              Sponsorship does not automatically guarantee preferential
              treatment, platform privileges or financial returns.
            </p>
          </div>

          <div className="sponsorship-commitment-list">
            <p>✓ Sponsorship terms will be discussed and agreed.</p>
            <p>✓ Contributions and resources will be documented.</p>
            <p>✓ Sponsorship does not guarantee financial returns.</p>
            <p>✓ No sponsor receives preferential recipient selection.</p>
            <p>✓ Sponsorship activities must respect participant privacy.</p>
          </div>
        </section>

        <section className="sponsorship-form-section" id="sponsorship-form">
          <div className="sponsorship-form-intro">
            <span className="sponsorship-eyebrow">LET'S WORK TOGETHER</span>
            <h2>Become a GIVEAWAY Sponsor</h2>
            <p>
              Interested in supporting GIVEAWAY? Complete the sponsorship
              enquiry form. Provide details about your organisation and
              the type of support you would like to discuss.
            </p>

            <div className="sponsorship-info">
              <strong>Please note</strong>
              <p>
                Submitting an enquiry does not constitute a sponsorship
                agreement or financial commitment. All proposals are
                subject to review and mutual agreement.
              </p>
            </div>
          </div>

          <form className="sponsorship-form" onSubmit={submitEnquiry}>
            <h3>Sponsorship Enquiry</h3>
            <p>Complete the form below to express your interest.</p>

            <div className="sponsorship-form-grid">
              <label>
                Sponsor / Organisation Name *
                <input
                  name="sponsorName"
                  value={form.sponsorName}
                  onChange={updateField}
                  required
                  maxLength="150"
                  placeholder="Enter name"
                />
              </label>

              <label>
                Sponsor Category *
                <select
                  name="sponsorType"
                  value={form.sponsorType}
                  onChange={updateField}
                  required
                >
                  <option value="">Select category</option>
                  <option>Company</option>
                  <option>Financial Institution</option>
                  <option>NGO / Non-profit</option>
                  <option>Foundation</option>
                  <option>Charity</option>
                  <option>Brand</option>
                  <option>Individual / Philanthropist</option>
                  <option>Technology Company</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Contact Person *
                <input
                  name="contactName"
                  value={form.contactName}
                  onChange={updateField}
                  required
                  maxLength="120"
                  placeholder="Full name"
                />
              </label>

              <label>
                Official Email Address *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  maxLength="200"
                  placeholder="name@example.com"
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  maxLength="40"
                  placeholder="Phone number"
                />
              </label>

              <label>
                Country *
                <input
                  name="country"
                  value={form.country}
                  onChange={updateField}
                  required
                  maxLength="100"
                  placeholder="Country"
                />
              </label>

              <label className="sponsorship-full">
                Sponsorship Interest *
                <select
                  name="sponsorshipType"
                  value={form.sponsorshipType}
                  onChange={updateField}
                  required
                >
                  <option value="">Select sponsorship interest</option>
                  <option>Corporate Sponsorship</option>
                  <option>Programme Sponsorship</option>
                  <option>Community Impact Sponsorship</option>
                  <option>Campaign Sponsorship</option>
                  <option>Technology Sponsorship</option>
                  <option>Individual Sponsorship</option>
                  <option>In-kind Sponsorship</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="sponsorship-full">
                Proposed Sponsorship Budget / Resource
                <input
                  name="budget"
                  value={form.budget}
                  onChange={updateField}
                  maxLength="150"
                  placeholder="Optional: amount, equipment, services or other resources"
                />
              </label>

              <label className="sponsorship-full">
                Tell Us About Your Sponsorship Proposal *
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  required
                  minLength="20"
                  maxLength="5000"
                  rows="6"
                  placeholder="Describe the support you would like to provide and what you hope to achieve..."
                />
              </label>
            </div>

            <button type="submit" disabled={loading} className="sponsorship-submit">
              {loading ? "Submitting..." : "Submit Sponsorship Enquiry →"}
            </button>

            {result && (
              <div className={`sponsorship-result ${result.type}`} role="status">
                {result.message}
              </div>
            )}

            <small>
              Do not submit passwords, bank details or sensitive financial
              information through this form.
            </small>
          </form>
        </section>

        <section className="sponsorship-final">
          <span className="sponsorship-eyebrow">A SHARED PURPOSE</span>
          <h2>Help Make Generosity Go Further.</h2>
          <p>
            Your support could help create opportunities for positive
            change. Let's explore what we can accomplish together.
          </p>
          <a href="#sponsorship-form">Start a Sponsorship Enquiry</a>
        </section>
      </main>

      <footer className="sponsorship-footer">
        <a href="/">GIVEAWAY</a>
        <p>Give a Little. Receive Unexpectedly. Change Someone's Life.</p>
        <div>
          <a href="/about">About</a>
          <a href="/partnership">Partnership</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </div>
        <small>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</small>
      </footer>
    </div>
  );
}
