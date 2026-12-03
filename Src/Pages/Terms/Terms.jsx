import React from "react";
import "./Terms.css";

const termsSections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "acceptance", title: "2. Acceptance of Terms" },
  { id: "eligibility", title: "3. Eligibility" },
  { id: "accounts", title: "4. User Accounts" },
  { id: "responsibilities", title: "5. User Responsibilities" },
  { id: "assistance", title: "6. Financial Assistance Requests" },
  { id: "random-giving", title: "7. Random Giving" },
  { id: "sponsored", title: "8. Sponsored Blessings" },
  { id: "donations", title: "9. Donations and Contributions" },
  { id: "payments", title: "10. Payments and Transactions" },
  { id: "prohibited", title: "11. Prohibited Activities" },
  { id: "verification", title: "12. Verification and Fraud Prevention" },
  { id: "content", title: "13. User Content and Intellectual Property" },
  { id: "third-party", title: "14. Third-Party Services" },
  { id: "availability", title: "15. Platform Availability" },
  { id: "termination", title: "16. Suspension and Termination" },
  { id: "liability", title: "17. Limitation of Liability" },
  { id: "indemnification", title: "18. Indemnification" },
  { id: "privacy", title: "19. Privacy and Data Protection" },
  { id: "changes", title: "20. Changes to These Terms" },
  { id: "law", title: "21. Governing Law and Disputes" },
  { id: "contact", title: "22. Contact Information" },
];

function Terms() {
  return (
    <div className="terms-page">

      {/* HERO SECTION */}
      <section className="terms-hero">
        <div className="terms-hero-content">
          <span className="terms-label">LEGAL INFORMATION</span>

          <h1>Terms & Conditions</h1>

          <p>
            Welcome to GIVEAWAY. These Terms and Conditions explain the
            rules, responsibilities and conditions that apply when you
            access or use our platform.
          </p>

          <div className="terms-updated">
            <span>Last reviewed: December 2026</span>
            <span className="terms-status">Official Platform Policy</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="terms-main">

        <aside className="terms-sidebar">
          <div className="terms-sidebar-card">
            <h3>On This Page</h3>

            <nav>
              {termsSections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <main className="terms-content">

          <div className="terms-intro-box">
            <div className="terms-intro-icon">⚖️</div>
            <div>
              <h3>Please Read Carefully</h3>
              <p>
                By accessing or using GIVEAWAY, you agree to comply with
                these Terms and Conditions. If you do not agree with
                these terms, you should not use the platform.
              </p>
            </div>
          </div>

          <section id="introduction" className="terms-section">
            <h2>1. Introduction</h2>

            <p>
              GIVEAWAY is a digital platform designed to support financial
              assistance initiatives, charitable giving, community support,
              sponsored assistance opportunities and crowdfunding-related
              activities.
            </p>

            <p>
              These Terms and Conditions govern your access to and use of
              the GIVEAWAY website, services, features and related
              communications.
            </p>

            <p>
              In these terms, the words "GIVEAWAY", "we", "our" and "us"
              refer to the operator of the platform. The words "you",
              "your" and "user" refer to anyone accessing or using the
              platform.
            </p>
          </section>

          <section id="acceptance" className="terms-section">
            <h2>2. Acceptance of Terms</h2>

            <p>
              By visiting our website, creating an account, submitting
              information, requesting assistance or using any available
              platform feature, you acknowledge that you have read,
              understood and agreed to these Terms and Conditions.
            </p>

            <p>
              If you are using GIVEAWAY on behalf of an organisation,
              business or another individual, you confirm that you have
              the authority to act on their behalf.
            </p>

            <p>
              Additional rules may apply to specific services, campaigns,
              promotions or sponsored programmes. Where applicable, those
              additional rules will form part of the terms governing that
              activity.
            </p>
          </section>

          <section id="eligibility" className="terms-section">
            <h2>3. Eligibility</h2>

            <p>To use GIVEAWAY, you must:</p>

            <ul>
              <li>Be at least 18 years old.</li>
              <li>Have the legal capacity to enter into an agreement.</li>
              <li>Provide accurate and truthful information.</li>
              <li>Use the platform for lawful purposes.</li>
              <li>Comply with applicable laws and regulations.</li>
            </ul>

            <p>
              We reserve the right to restrict access where we reasonably
              believe that a user does not meet the eligibility
              requirements or has provided misleading information.
            </p>
          </section>

          <section id="accounts" className="terms-section">
            <h2>4. User Accounts</h2>

            <p>
              Certain GIVEAWAY services may require you to create a
              personal account.
            </p>

            <p>When creating an account, you agree to:</p>

            <ul>
              <li>Provide accurate registration information.</li>
              <li>Keep your login details confidential.</li>
              <li>Maintain the security of your account.</li>
              <li>Notify us if you suspect unauthorised account access.</li>
              <li>Not impersonate another person or organisation.</li>
              <li>Not create accounts for fraudulent purposes.</li>
            </ul>

            <p>
              You are responsible for activities carried out through your
              account, subject to applicable law and any security
              obligations we may have.
            </p>
          </section>

          <section id="responsibilities" className="terms-section">
            <h2>5. User Responsibilities</h2>

            <p>
              Every user is expected to act honestly, respectfully and
              responsibly when interacting with GIVEAWAY.
            </p>

            <p>You agree not to:</p>

            <ul>
              <li>Submit false or misleading information.</li>
              <li>Manipulate assistance or giving processes.</li>
              <li>Harass, threaten or deceive other users.</li>
              <li>Misuse another person's personal information.</li>
              <li>Attempt to interfere with platform operations.</li>
              <li>Use GIVEAWAY to facilitate unlawful activities.</li>
            </ul>
          </section>

          <section id="assistance" className="terms-section">
            <h2>6. Financial Assistance Requests</h2>

            <p>
              GIVEAWAY may provide features through which eligible users
              can submit requests for financial or other forms of
              assistance.
            </p>

            <p>
              By submitting an assistance request, you confirm that:
            </p>

            <ul>
              <li>Your request is genuine and made in good faith.</li>
              <li>The information you provide is accurate.</li>
              <li>You have permission to share any documents submitted.</li>
              <li>You will update information that becomes inaccurate.</li>
            </ul>

            <p>
              Submitting a request does not guarantee approval, selection,
              funding or receipt of assistance.
            </p>

            <p>
              Assistance requests may be reviewed, verified, prioritised
              or declined according to applicable programme requirements
              and published eligibility criteria.
            </p>

            <p>
              GIVEAWAY reserves the right to request additional information
              where reasonably necessary to assess a request.
            </p>
          </section>

          <section id="random-giving" className="terms-section">
            <h2>7. Random Giving</h2>

            <p>
              Random Giving is a proposed or available platform feature
              intended to facilitate giving opportunities in accordance
              with the rules of the relevant programme.
            </p>

            <p>
              Where this feature is enabled, users must comply with the
              published eligibility requirements, selection procedures
              and participation rules.
            </p>

            <ul>
              <li>Participation does not guarantee receiving assistance.</li>
              <li>Selection must follow the applicable published rules.</li>
              <li>Users must not manipulate or interfere with selection.</li>
              <li>False accounts and fraudulent entries are prohibited.</li>
            </ul>

            <p>
              Any specific selection process, eligibility requirements,
              programme limits and applicable legal conditions will be
              communicated separately before participation.
            </p>

            <p>
              Random Giving must not be interpreted as a promise of
              financial returns or guaranteed benefits.
            </p>
          </section>

          <section id="sponsored" className="terms-section">
            <h2>8. Sponsored Blessings</h2>

            <p>
              GIVEAWAY may provide opportunities for businesses,
              organisations, individuals or other approved sponsors to
              support assistance initiatives through sponsored programmes.
            </p>

            <p>
              Sponsors must ensure that their contributions, promotional
              materials and participation comply with applicable laws
              and platform requirements.
            </p>

            <p>
              GIVEAWAY may review, approve, reject, modify or remove
              sponsored content that violates these terms or applicable
              programme rules.
            </p>

            <p>
              Sponsorship does not automatically guarantee a particular
              promotional result, audience reach or commercial outcome.
              Any specific sponsorship commitments must be agreed
              separately in writing.
            </p>
          </section>

          <section id="donations" className="terms-section">
            <h2>9. Donations and Contributions</h2>

            <p>
              Where donation or contribution features are made available,
              users may be permitted to support eligible individuals,
              campaigns or approved initiatives.
            </p>

            <p>
              Before making a contribution, users should carefully review
              the relevant campaign information and any applicable
              contribution conditions.
            </p>

            <p>
              Users must not use contributions to fund illegal activities,
              misrepresent campaign purposes or deceive other participants.
            </p>

            <p>
              The availability of a donation feature does not establish
              that every campaign has been independently verified in
              every respect. Any verification status displayed should
              be considered alongside the information provided for
              that campaign.
            </p>
          </section>

          <section id="payments" className="terms-section">
            <h2>10. Payments and Transactions</h2>

            <p>
              If payment, donation or withdrawal services are enabled,
              transactions will be subject to the applicable payment
              instructions, fees, limits and conditions displayed
              before the transaction is completed.
            </p>

            <p>
              Users must provide correct payment information and must
              not use payment methods they are not authorised to use.
            </p>

            <p>
              Payment processing may involve third-party financial
              institutions or payment service providers. Their own
              terms and conditions may also apply.
            </p>

            <p>
              GIVEAWAY will communicate any applicable transaction
              charges, processing conditions and refund arrangements
              before users complete relevant transactions.
            </p>

            <p>
              Refunds, reversals, failed transactions and disputed
              payments will be handled according to the applicable
              transaction terms, payment provider procedures and
              relevant laws.
            </p>

            <p>
              Nothing in this section should be understood as a
              representation that a payment or withdrawal feature
              is currently operational.
            </p>
          </section>

          <section id="prohibited" className="terms-section">
            <h2>11. Prohibited Activities</h2>

            <p>
              The following activities are strictly prohibited:
            </p>

            <ul>
              <li>Fraud, impersonation and identity theft.</li>
              <li>Submitting fabricated assistance requests.</li>
              <li>Creating fake campaigns or sponsorship opportunities.</li>
              <li>Money laundering or financing unlawful activities.</li>
              <li>Using stolen payment information.</li>
              <li>Harassment, threats or abusive communication.</li>
              <li>Uploading malicious software or harmful files.</li>
              <li>Attempting unauthorised access to platform systems.</li>
              <li>Manipulating platform features or selection processes.</li>
              <li>Violating another person's intellectual property rights.</li>
            </ul>

            <p>
              We may investigate suspected violations and take
              appropriate action in accordance with these terms
              and applicable law.
            </p>
          </section>

          <section id="verification" className="terms-section">
            <h2>12. Verification and Fraud Prevention</h2>

            <p>
              GIVEAWAY may introduce identity checks, document reviews,
              account monitoring and other verification procedures
              to help protect users and reduce fraudulent activities.
            </p>

            <p>
              Users agree to provide reasonable supporting information
              when required for legitimate verification purposes.
            </p>

            <p>
              We may restrict, delay or decline certain activities
              while a relevant verification or fraud investigation
              is ongoing, subject to applicable law.
            </p>

            <p>
              Verification does not guarantee that every statement,
              campaign or activity on the platform is free from risk.
            </p>
          </section>

          <section id="content" className="terms-section">
            <h2>13. User Content and Intellectual Property</h2>

            <p>
              Users may be permitted to submit text, photographs,
              documents, campaign descriptions and other materials
              to GIVEAWAY.
            </p>

            <p>
              You retain ownership of content you lawfully own.
              However, by submitting content, you grant GIVEAWAY
              a non-exclusive, worldwide, royalty-free licence to
              host, store, reproduce, display and use that content
              as reasonably necessary to operate, promote and provide
              the relevant platform services.
            </p>

            <p>
              You confirm that you have the rights and permissions
              necessary to submit the content.
            </p>

            <p>
              GIVEAWAY's name, branding, design, logos, original
              platform materials and software are protected by
              applicable intellectual property laws.
            </p>

            <p>
              You must not copy, reproduce, distribute or commercially
              exploit our protected materials without permission,
              except where permitted by law.
            </p>
          </section>

          <section id="third-party" className="terms-section">
            <h2>14. Third-Party Services</h2>

            <p>
              GIVEAWAY may integrate with or provide links to external
              websites, payment providers, communication services
              and other third-party platforms.
            </p>

            <p>
              Third-party services operate under their own terms
              and privacy policies. We encourage users to review
              those policies before using external services.
            </p>

            <p>
              We are not responsible for independent third-party
              services beyond responsibilities imposed on us
              by applicable law.
            </p>
          </section>

          <section id="availability" className="terms-section">
            <h2>15. Platform Availability</h2>

            <p>
              We aim to make GIVEAWAY accessible and reliable.
              However, uninterrupted availability cannot be guaranteed.
            </p>

            <p>
              Access may occasionally be affected by:
            </p>

            <ul>
              <li>Scheduled maintenance and upgrades.</li>
              <li>Technical failures or system interruptions.</li>
              <li>Internet or telecommunications problems.</li>
              <li>Cybersecurity incidents.</li>
              <li>Events outside our reasonable control.</li>
            </ul>

            <p>
              We may modify, suspend or discontinue individual
              features where reasonably necessary, subject to
              applicable legal obligations.
            </p>
          </section>

          <section id="termination" className="terms-section">
            <h2>16. Suspension and Termination</h2>

            <p>
              We may restrict, suspend or terminate an account or
              access to particular services where we reasonably
              believe that:
            </p>

            <ul>
              <li>These Terms and Conditions have been violated.</li>
              <li>Fraudulent or unlawful activity has occurred.</li>
              <li>False or misleading information has been submitted.</li>
              <li>Platform security or other users may be at risk.</li>
              <li>We are legally required to take such action.</li>
            </ul>

            <p>
              Where appropriate and legally permissible, we may
              provide notice or an opportunity to address the issue.
            </p>

            <p>
              Users may request account closure through the
              available account settings or official support channel.
              Account closure does not remove obligations that
              lawfully survive termination.
            </p>
          </section>

          <section id="liability" className="terms-section">
            <h2>17. Limitation of Liability</h2>

            <p>
              To the extent permitted by applicable law, GIVEAWAY
              will not be responsible for indirect or consequential
              losses arising from the use of the platform where
              such liability may lawfully be excluded.
            </p>

            <p>
              We do not guarantee that users will receive financial
              assistance, donations, sponsorships or any particular
              outcome through the platform.
            </p>

            <p>
              Nothing in these terms excludes or limits liability
              that cannot lawfully be excluded or limited, including
              any applicable consumer rights or statutory protections.
            </p>
          </section>

          <section id="indemnification" className="terms-section">
            <h2>18. Indemnification</h2>

            <p>
              To the extent permitted by applicable law, you agree
              to be responsible for losses, claims and reasonable
              expenses arising directly from your unlawful conduct,
              fraudulent activity or material breach of these terms.
            </p>

            <p>
              This provision does not remove any rights or protections
              that cannot legally be waived.
            </p>
          </section>

          <section id="privacy" className="terms-section">
            <h2>19. Privacy and Data Protection</h2>

            <p>
              We respect the privacy of our users and aim to handle
              personal information responsibly.
            </p>

            <p>
              The collection, use, storage and processing of personal
              information are explained in our Privacy Policy.
            </p>

            <p>
              By using GIVEAWAY, you acknowledge that you have been
              provided with access to our Privacy Policy.
            </p>

            <p>
              Our privacy practices are intended to comply with
              applicable data protection laws, including the
              Nigeria Data Protection Act 2023, where applicable.
            </p>

            <a href="/privacy" className="terms-inline-link">
              Read our Privacy Policy →
            </a>
          </section>

          <section id="changes" className="terms-section">
            <h2>20. Changes to These Terms</h2>

            <p>
              We may update these Terms and Conditions to reflect
              changes in our services, business operations, legal
              requirements or platform policies.
            </p>

            <p>
              Updated terms will be published on this page with
              a revised review or effective date.
            </p>

            <p>
              Where changes materially affect users, we will take
              reasonable steps to provide appropriate notice.
            </p>

            <p>
              Continued use of the platform after revised terms
              become effective will be subject to those terms,
              to the extent permitted by applicable law.
            </p>
          </section>

          <section id="law" className="terms-section">
            <h2>21. Governing Law and Disputes</h2>

            <p>
              These Terms and Conditions are intended to be governed
              by the laws of the Federal Republic of Nigeria.
            </p>

            <p>
              If a dispute arises, we encourage users to contact
              our support team first so that the matter can be
              reviewed and, where possible, resolved amicably.
            </p>

            <p>
              Where a dispute cannot be resolved informally, it
              may be referred to the appropriate courts or other
              legally recognised dispute resolution mechanisms
              in accordance with applicable Nigerian law.
            </p>

            <p>
              Nothing in this section prevents a user from exercising
              any statutory rights or remedies available under
              applicable law.
            </p>
          </section>

          <section id="contact" className="terms-section">
            <h2>22. Contact Information</h2>

            <p>
              If you have questions, complaints or concerns about
              these Terms and Conditions, please contact the
              GIVEAWAY team through our official support channels.
            </p>

            <div className="terms-contact-card">
              <h3>GIVEAWAY Support</h3>

              <p>
                Website: Your official GIVEAWAY website
              </p>

              <p>
                Email: Your official support email
              </p>

              <p>
                Business Address: Your registered business address
              </p>

              <a href="/contact" className="terms-contact-button">
                Contact Our Team
              </a>
            </div>
          </section>

          {/* FINAL NOTICE */}
          <div className="terms-final-notice">
            <div className="terms-final-icon">✓</div>

            <h3>Thank You for Choosing GIVEAWAY</h3>

            <p>
              We are committed to building a responsible platform
              that encourages transparency, trust, accountability
              and meaningful support within communities.
            </p>

            <a href="/" className="terms-home-button">
              Back to Homepage
            </a>
          </div>

        </main>
      </section>

    </div>
  );
}

export default Terms;
