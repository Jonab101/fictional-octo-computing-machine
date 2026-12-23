import React from "react";
import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <div className="how-page">

      {/* HERO SECTION */}
      <section className="how-hero">
        <div className="how-container">
          <span className="how-label">SIMPLE. TRANSPARENT. IMPACTFUL.</span>

          <h1>
            How <span>GIVEAWAY</span> Works
          </h1>

          <p>
            Giving should be simple, meaningful, and accessible.
            Discover how GIVEAWAY connects people who need support
            with individuals and organizations willing to make a difference.
          </p>

          <div className="how-hero-buttons">
            <a href="/register" className="how-btn-primary">
              Get Started
            </a>

            <a href="#how-process" className="how-btn-outline">
              Explore the Process
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="how-intro">
        <div className="how-container how-intro-grid">

          <div>
            <span className="how-small-label">THE GIVEAWAY EXPERIENCE</span>

            <h2>
              Making generosity easier, one connection at a time.
            </h2>
          </div>

          <div>
            <p>
              GIVEAWAY is designed to create opportunities for people
              to give, receive assistance, and participate in meaningful
              acts of generosity.
            </p>

            <p>
              Whether you are seeking financial assistance, supporting
              someone's needs, or exploring opportunities to give,
              the platform aims to make the experience straightforward
              and accessible.
            </p>
          </div>

        </div>
      </section>

      {/* MAIN PROCESS */}
      <section className="how-process" id="how-process">
        <div className="how-container">

          <div className="how-section-heading">
            <span className="how-small-label">GETTING STARTED</span>
            <h2>How the Process Works</h2>
            <p>
              A simple overview of the different ways to participate
              in the GIVEAWAY community.
            </p>
          </div>

          <div className="how-steps-grid">

            <div className="how-step-card">
              <div className="how-step-number">01</div>
              <div className="how-step-icon">👤</div>
              <h3>Create an Account</h3>
              <p>
                Begin by registering on the platform and providing
                the information required to create your account.
              </p>
            </div>

            <div className="how-step-card">
              <div className="how-step-number">02</div>
              <div className="how-step-icon">🧭</div>
              <h3>Explore Opportunities</h3>
              <p>
                Explore available assistance opportunities, giving
                activities, campaigns, and other platform initiatives.
              </p>
            </div>

            <div className="how-step-card">
              <div className="how-step-number">03</div>
              <div className="how-step-icon">🤝</div>
              <h3>Choose How to Participate</h3>
              <p>
                Depending on your needs and eligibility, you may
                participate as someone seeking assistance, a giver,
                or an organization.
              </p>
            </div>

            <div className="how-step-card">
              <div className="how-step-number">04</div>
              <div className="how-step-icon">💜</div>
              <h3>Make an Impact</h3>
              <p>
                Take part in meaningful giving opportunities and
                contribute towards building a community where
                generosity matters.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOR PEOPLE SEEKING ASSISTANCE */}
      <section className="how-audience">
        <div className="how-container how-audience-grid">

          <div className="how-audience-content">
            <span className="how-small-label">FOR THOSE SEEKING SUPPORT</span>

            <h2>How to Request Assistance</h2>

            <p>
              If you need financial assistance or support, GIVEAWAY
              aims to provide a structured way to present your needs
              and connect with potential supporters.
            </p>

            <div className="how-list-item">
              <span>01</span>
              <div>
                <h4>Register on GIVEAWAY</h4>
                <p>Create an account using your required details.</p>
              </div>
            </div>

            <div className="how-list-item">
              <span>02</span>
              <div>
                <h4>Submit Your Request</h4>
                <p>
                  Provide the relevant information about your
                  circumstances and the assistance you need.
                </p>
              </div>
            </div>

            <div className="how-list-item">
              <span>03</span>
              <div>
                <h4>Await Review</h4>
                <p>
                  Your submission may be reviewed according to
                  the platform's applicable requirements and policies.
                </p>
              </div>
            </div>

            <div className="how-list-item">
              <span>04</span>
              <div>
                <h4>Follow Your Request</h4>
                <p>
                  Check the platform for updates and any available
                  next steps concerning your submission.
                </p>
              </div>
            </div>

          </div>

          <div className="how-feature-box">
            <div className="how-feature-symbol">♥</div>
            <h3>Your Needs Matter</h3>
            <p>
              Everyone deserves to be treated with dignity.
              GIVEAWAY is built around the idea that a helping
              hand can make a meaningful difference.
            </p>
            <span>GIVE WITH PURPOSE. RECEIVE WITH DIGNITY.</span>
          </div>

        </div>
      </section>

      {/* FOR GIVERS */}
      <section className="how-givers">
        <div className="how-container">

          <div className="how-section-heading">
            <span className="how-small-label">FOR INDIVIDUAL GIVERS</span>
            <h2>How to Give and Support Others</h2>
            <p>
              Your generosity can help create opportunities and
              provide support to people who need it.
            </p>
          </div>

          <div className="how-giver-grid">

            <div className="how-giver-card">
              <span>01</span>
              <h3>Discover Requests</h3>
              <p>
                Explore assistance requests and giving opportunities
                presented on the platform.
              </p>
            </div>

            <div className="how-giver-card">
              <span>02</span>
              <h3>Choose Who to Support</h3>
              <p>
                Review the available information and decide which
                causes or individuals you would like to support.
              </p>
            </div>

            <div className="how-giver-card">
              <span>03</span>
              <h3>Make Your Contribution</h3>
              <p>
                Where contribution facilities are available, follow
                the provided instructions to support your chosen cause.
              </p>
            </div>

            <div className="how-giver-card">
              <span>04</span>
              <h3>Be Part of the Impact</h3>
              <p>
                Become part of a community that values compassion,
                generosity, and positive change.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* RANDOM GIVING */}
      <section className="how-random">
        <div className="how-container how-random-content">

          <div>
            <span className="how-small-label">RANDOM GIVING</span>

            <h2>
              Sometimes, a little surprise can change someone's day.
            </h2>

            <p>
              Random Giving is a concept designed to create
              opportunities for unexpected acts of generosity.
              Eligible participants may have the opportunity to
              receive support through designated giving activities.
            </p>

            <p>
              Participation, selection procedures, eligibility
              requirements, and any applicable conditions will be
              governed by the platform's published rules.
            </p>

            <a href="/register" className="how-btn-primary">
              Join the Community
            </a>
          </div>

          <div className="how-random-visual">
            <div className="how-random-circle">
              <span>GIVE</span>
              <strong>♥</strong>
              <span>HOPE</span>
            </div>
          </div>

        </div>
      </section>

      {/* ORGANIZATIONS */}
      <section className="how-organizations">
        <div className="how-container">

          <div className="how-section-heading">
            <span className="how-small-label">FOR BUSINESSES & ORGANIZATIONS</span>
            <h2>Partner With GIVEAWAY</h2>
            <p>
              Organizations can explore opportunities to support
              communities through structured giving initiatives.
            </p>
          </div>

          <div className="how-org-grid">

            <div className="how-org-card">
              <div>🏢</div>
              <h3>Corporate Giving</h3>
              <p>
                Explore ways to support individuals and communities
                through corporate social responsibility initiatives.
              </p>
            </div>

            <div className="how-org-card">
              <div>🎯</div>
              <h3>Sponsored Campaigns</h3>
              <p>
                Explore opportunities to sponsor approved campaigns
                and community-focused initiatives.
              </p>
            </div>

            <div className="how-org-card">
              <div>🌍</div>
              <h3>Community Impact</h3>
              <p>
                Work towards initiatives that encourage generosity
                and create meaningful social impact.
              </p>
            </div>

          </div>

          <div className="how-org-cta">
            <h3>Interested in becoming a partner?</h3>
            <p>
              Let's explore how your organization can contribute
              to meaningful giving initiatives.
            </p>
            <a href="/partnership" className="how-btn-primary">
              Explore Partnerships
            </a>
          </div>

        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="how-notice">
        <div className="how-container">
          <div className="how-notice-box">
            <h3>Important Information</h3>
            <p>
              Creating an account or submitting an assistance request
              does not automatically guarantee financial assistance.
              All participation is subject to applicable eligibility
              requirements, review procedures, platform policies,
              and the availability of support.
            </p>
            <p>
              Users should always review the platform's Terms and
              Conditions, Privacy Policy, and relevant participation
              guidelines before taking part in any activity.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="how-final-cta">
        <div className="how-container">
          <span>YOUR JOURNEY STARTS HERE</span>
          <h2>Be Part of Something Meaningful.</h2>
          <p>
            Whether you want to give, receive support, or partner
            with us, there is a place for you in the GIVEAWAY community.
          </p>

          <a href="/register" className="how-btn-light">
            Create Your Account
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="how-footer">
        <div className="how-container how-footer-content">

          <div>
            <h2>GIVEAWAY<span>.</span></h2>
            <p>
              Building a community where generosity creates
              opportunities and hope.
            </p>
          </div>

          <div className="how-footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/faq">FAQs</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>

        </div>

        <div className="how-footer-bottom">
          © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default HowItWorks;
