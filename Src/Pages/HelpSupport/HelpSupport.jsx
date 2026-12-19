
import React, { useState } from "react";
import "./HelpSupport.css";

function HelpSupport() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "General Enquiry",
    subject: "",
    message: ""
  });

  const [formMessage, setFormMessage] = useState("");

  const categories = [
    "All",
    "Account",
    "Giving",
    "Assistance",
    "Payments",
    "Security"
  ];

  const faqs = [
    {
      category: "Account",
      question: "How do I create a GIVEAWAY account?",
      answer:
        "Visit the Sign Up page and provide the requested information. Follow the instructions displayed during registration. Account creation and verification features must be available before you can complete the process."
    },
    {
      category: "Account",
      question: "What should I do if I cannot log in?",
      answer:
        "Check that your email address and password are correct. If you have forgotten your password, use the password recovery option when available. If the problem continues, contact our support team."
    },
    {
      category: "Account",
      question: "Can I update my profile information?",
      answer:
        "You can manage your profile through Profile Settings. Some changes may require additional verification once the account system is fully implemented."
    },
    {
      category: "Giving",
      question: "How does giving work on GIVEAWAY?",
      answer:
        "GIVEAWAY is designed to make voluntary giving easier by connecting people who wish to give with people who may need assistance. Available giving options and their rules will be displayed on the platform."
    },
    {
      category: "Giving",
      question: "Is giving compulsory?",
      answer:
        "No. Registration does not create an obligation to give. GIVEAWAY is built around voluntary participation. Never send money because someone claims you must pay to unlock an opportunity."
    },
    {
      category: "Assistance",
      question: "How can I request assistance?",
      answer:
        "Where assistance applications are available, visit the relevant assistance section and follow the published application instructions. Submitting a request does not guarantee that assistance will be awarded."
    },
    {
      category: "Assistance",
      question: "Does registering guarantee financial assistance?",
      answer:
        "No. Creating an account or submitting a request does not guarantee financial assistance. Any selection process and eligibility conditions will be explained in the relevant programme rules."
    },
    {
      category: "Payments",
      question: "What should I do if a transaction fails?",
      answer:
        "Do not immediately repeat a payment if you are unsure whether the first transaction succeeded. Keep your transaction reference and contact support through the official channels for guidance."
    },
    {
      category: "Payments",
      question: "Does GIVEAWAY charge registration fees?",
      answer:
        "GIVEAWAY's stated platform principle is that users should not be required to pay registration or subscription fees. Be cautious of anyone requesting payment to create an account or guarantee assistance."
    },
    {
      category: "Security",
      question: "How can I protect my account?",
      answer:
        "Use a strong, unique password. Never share your password, verification codes or private account information. Access GIVEAWAY through its official website and report suspicious activity."
    },
    {
      category: "Security",
      question: "What should I do if someone impersonates GIVEAWAY?",
      answer:
        "Do not share personal information or send money to the person. Save relevant evidence and report the account or message to our support team."
    }
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormMessage(
      "Your message has been prepared in this demo. Support message delivery will become available after backend integration."
    );
  };

  return (
    <div className="help-page">
      <header className="help-header">
        <div className="help-header-inner">
          <a href="/" className="help-logo">
            GIVE<span>AWAY</span>
          </a>

          <nav className="help-nav">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/faq">FAQ</a>
            <a href="/contact">Contact</a>
          </nav>

          <a href="/dashboard" className="help-dashboard-btn">
            Dashboard
          </a>
        </div>
      </header>

      <main>
        <section className="help-hero">
          <div className="help-hero-content">
            <span className="help-hero-label">GIVEAWAY SUPPORT CENTRE</span>
            <h1>How can we help you?</h1>
            <p>
              Find answers, get guidance and reach our support team whenever
              you need assistance using GIVEAWAY.
            </p>

            <div className="help-search">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="Search for answers..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveCategory("All");
                }}
              />
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("help-faq-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Search
              </button>
            </div>

            <span className="help-search-note">
              Search account, giving, assistance, payment and security topics.
            </span>
          </div>
        </section>

        <section className="help-content">
          <div className="help-intro">
            <span className="help-section-label">SUPPORT RESOURCES</span>
            <h2>What do you need help with?</h2>
            <p>
              Explore the support sections below to find the information
              you're looking for.
            </p>
          </div>

          <div className="help-categories-grid">
            <a href="#help-faq-section" className="help-category-card">
              <div className="help-category-icon">?</div>
              <h3>Frequently Asked Questions</h3>
              <p>Find answers to common questions about GIVEAWAY.</p>
              <span>Explore answers →</span>
            </a>

            <a href="#contact-support" className="help-category-card">
              <div className="help-category-icon">✉</div>
              <h3>Contact Support</h3>
              <p>Send our support team a question or report a problem.</p>
              <span>Get in touch →</span>
            </a>

            <a href="/how-it-works" className="help-category-card">
              <div className="help-category-icon">↗</div>
              <h3>How GIVEAWAY Works</h3>
              <p>Understand the platform and its main features.</p>
              <span>Learn more →</span>
            </a>

            <a href="/guidelines" className="help-category-card">
              <div className="help-category-icon">☰</div>
              <h3>User Guidelines</h3>
              <p>Learn about responsible and safe platform use.</p>
              <span>Read guidelines →</span>
            </a>
          </div>

          <section className="help-faq-section" id="help-faq-section">
            <div className="help-section-heading">
              <div>
                <span className="help-section-label">KNOWLEDGE CENTRE</span>
                <h2>Frequently Asked Questions</h2>
                <p>
                  Browse answers to questions users commonly ask.
                </p>
              </div>

              <a href="/faq" className="all-faq-link">
                Visit FAQ Page →
              </a>
            </div>

            <div className="faq-category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "faq-category-btn active"
                      : "faq-category-btn"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="help-questions">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div className="help-question-card" key={faq.question}>
                    <button
                      className="help-question"
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                    >
                      <span>{faq.question}</span>
                      <span className="faq-toggle">
                        {openFaq === index ? "−" : "+"}
                      </span>
                    </button>

                    {openFaq === index && (
                      <div className="help-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="help-no-results">
                  <h3>No matching answers found</h3>
                  <p>
                    Try another search term or contact our support team.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All");
                    }}
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          </section>

          <section className="help-contact-section" id="contact-support">
            <div className="help-contact-info">
              <span className="help-section-label">WE ARE HERE TO HELP</span>
              <h2>Still need assistance?</h2>
              <p>
                If you cannot find the answer you're looking for, send us a
                message. Provide enough information for our team to understand
                your enquiry.
              </p>

              <div className="help-contact-item">
                <div className="help-contact-icon">✉</div>
                <div>
                  <strong>Email Support</strong>
                  <p>Use our official support email address.</p>
                  <a href="mailto:support@giveaway.com">
                    support@giveaway.com
                  </a>
                </div>
              </div>

              <div className="help-contact-item">
                <div className="help-contact-icon">◷</div>
                <div>
                  <strong>Support Enquiries</strong>
                  <p>
                    Include your account email and relevant reference numbers
                    when contacting us.
                  </p>
                </div>
              </div>

              <div className="help-security-note">
                <strong>Security reminder</strong>
                <p>
                  GIVEAWAY support will never need your password or one-time
                  verification code.
                </p>
              </div>
            </div>

            <div className="help-contact-form-card">
              <h3>Send us a message</h3>
              <p>Complete the form below with your enquiry.</p>

              {formMessage && (
                <div className="help-form-message" role="status">
                  {formMessage}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="help-form-row">
                  <div className="help-form-field">
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="help-form-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="help-form-field">
                  <label>Enquiry Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option>General Enquiry</option>
                    <option>Account Problem</option>
                    <option>Giving Enquiry</option>
                    <option>Assistance Request</option>
                    <option>Payment Problem</option>
                    <option>Security Report</option>
                    <option>Technical Problem</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="help-form-field">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is your enquiry about?"
                    required
                  />
                </div>

                <div className="help-form-field">
                  <label>Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Explain how we can help you..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="help-submit-btn">
                  Submit Enquiry →
                </button>

                <span className="help-form-disclaimer">
                  Please do not include passwords, card details or private
                  verification codes.
                </span>
              </form>
            </div>
          </section>
        </section>

        <section className="help-bottom-cta">
          <h2>We're committed to making your experience better.</h2>
          <p>
            Thank you for being part of a community built around generosity.
          </p>
          <a href="/contact">Contact GIVEAWAY</a>
        </section>
      </main>

      <footer className="help-footer">
        <div className="help-footer-inner">
          <div>
            <a href="/" className="help-logo">
              GIVE<span>AWAY</span>
            </a>
            <p>Give a Little. Receive Unexpectedly. Change Someone's Life.</p>
          </div>

          <div className="help-footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/guidelines">User Guidelines</a>
            <a href="/contact">Contact Us</a>
          </div>

          <span>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default HelpSupport;
