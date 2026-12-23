import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    // Connect this form to your backend before accepting real messages.
    setStatus("Your message has been prepared. Please connect the form to the GIVEAWAY support system to submit it.");

  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-container">
          <span className="contact-label">WE'RE HERE TO HELP</span>

          <h1>Let's Start a <span>Conversation.</span></h1>

          <p>
            Have a question, need assistance, or interested in partnering
            with GIVEAWAY? Our team would love to hear from you.
          </p>

          <a href="#contact-form" className="contact-hero-btn">
            Send Us a Message
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="contact-intro">
        <div className="contact-container">
          <span className="contact-small-label">CONTACT GIVEAWAY</span>

          <h2>How Can We Help You?</h2>

          <p>
            Whether you're experiencing an issue, seeking information
            about our platform, or exploring a partnership opportunity,
            we're committed to making communication straightforward.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-information">
        <div className="contact-container contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-info-icon">✉</div>
            <h3>Email Support</h3>
            <p>
              For general questions and enquiries, contact our
              support team through our official email address.
            </p>
            <span>Official support email coming soon</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">☎</div>
            <h3>Phone Support</h3>
            <p>
              Our official phone support details will be published
              here when available.
            </p>
            <span>Phone support coming soon</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">🤝</div>
            <h3>Business Partnerships</h3>
            <p>
              Interested in corporate giving, sponsorships, or
              collaborating with GIVEAWAY?
            </p>
            <a href="/partnership">Explore Partnerships</a>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-container contact-form-grid">

          <div className="contact-form-text">
            <span className="contact-small-label">GET IN TOUCH</span>

            <h2>Send Us a Message</h2>

            <p>
              Complete the form with your details and enquiry.
              Please provide accurate information so our team can
              understand how best to assist you.
            </p>

            <div className="contact-promise">
              <span>✓</span>
              <div>
                <h4>Clear Communication</h4>
                <p>We aim to make every support interaction helpful and respectful.</p>
              </div>
            </div>

            <div className="contact-promise">
              <span>✓</span>
              <div>
                <h4>Privacy Matters</h4>
                <p>Your information should be handled according to our privacy policy.</p>
              </div>
            </div>

            <div className="contact-promise">
              <span>✓</span>
              <div>
                <h4>Support & Enquiries</h4>
                <p>Use this form for general questions and platform-related enquiries.</p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">

            <form onSubmit={handleSubmit}>

              <div className="contact-input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-input-group">
                <label>Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an enquiry type</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Account Support">Account Support</option>
                  <option value="Financial Assistance">Financial Assistance</option>
                  <option value="Giving and Donations">Giving and Donations</option>
                  <option value="Business Partnership">Business Partnership</option>
                  <option value="Technical Issue">Technical Issue</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact-input-group">
                <label>Your Message</label>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message →
              </button>

              {status && (
                <p className="contact-status" role="status">
                  {status}
                </p>
              )}

              <p className="contact-form-note">
                By submitting this form, you acknowledge our Privacy Policy
                and Terms & Conditions.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* FAQ SUPPORT */}
      <section className="contact-faq">
        <div className="contact-container">
          <h2>Looking for Quick Answers?</h2>

          <p>
            You may find the information you need in our frequently
            asked questions section.
          </p>

          <a href="/faq" className="contact-faq-btn">
            Visit Help Centre
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="contact-final">
        <div className="contact-container">
          <h2>Every Conversation Matters.</h2>

          <p>
            At GIVEAWAY, we believe that meaningful connections
            begin with open communication.
          </p>

          <a href="/" className="contact-final-btn">
            Back to Homepage
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <div className="contact-container contact-footer-content">

          <div>
            <h2>GIVEAWAY<span>.</span></h2>
            <p>
              Building a community where generosity creates
              opportunities and hope.
            </p>
          </div>

          <div className="contact-footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/faq">FAQs</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>

        </div>

        <div className="contact-footer-bottom">
          © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default ContactUs;
