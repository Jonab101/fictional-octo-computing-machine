
import React, { useState } from "react";
import "./UserDashboard.css";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard Home", icon: "⌂", path: "/dashboard" }
    ]
  },
  {
    title: "GIVING SERVICES",
    items: [
      { name: "Direct Giveaway", icon: "↗", path: "/direct-giveaway" },
      { name: "Random Giveaway", icon: "✳", path: "/random-giveaway" },
      { name: "Create Campaign", icon: "＋", path: "/campaign/create" },
      { name: "My Campaigns", icon: "▤", path: "/my-campaigns" },
      { name: "Manage Campaign", icon: "⚙", path: "/manage-campaigns" },
      { name: "Corporate Giveaways", icon: "▣", path: "/corporate-giveaways" }
    ]
  },
  {
    title: "RECEIVING",
    items: [
      { name: "Received Giveaways", icon: "↓", path: "/received-giveaways" },
      { name: "My Allocations", icon: "◇", path: "/my-allocations" },
      { name: "My GIVEAWAY ID", icon: "▦", path: "/my-giveaway-id" }
    ]
  },
  {
    title: "MY FINANCES",
    items: [
      { name: "Account Balance", icon: "◉", path: "/account-balance" },
      { name: "Add Funds", icon: "＋", path: "/add-funds" },
      { name: "Withdraw Funds", icon: "↗", path: "/withdraw-funds" },
      { name: "Transactions", icon: "⇄", path: "/transactions" },
      { name: "Distribution History", icon: "☷", path: "/distribution-history" }
    ]
  },
  {
    title: "ACCOUNT",
    items: [
      { name: "Profile Settings", icon: "♙", path: "/profile-settings" },
      { name: "Account Verification", icon: "✓", path: "/account-verification" },
      { name: "Notifications", icon: "♧", path: "/notifications" },
      { name: "Saved Campaigns", icon: "♡", path: "/saved-campaigns" },
      { name: "Security & Privacy", icon: "♢", path: "/security-privacy" }
    ]
  },
  {
    title: "SUPPORT",
    items: [
      { name: "Support Tickets", icon: "?", path: "/support-tickets" },
      { name: "Help & Support", icon: "ⓘ", path: "/help-support" }
    ]
  }
];

const services = [
  {
    number: "01",
    title: "Direct Giveaway",
    description:
      "Send financial assistance directly to one person or multiple registered GIVEAWAY users.",
    icon: "↗",
    path: "/direct-giveaway",
    action: "Start Direct Giveaway",
    className: "direct"
  },
  {
    number: "02",
    title: "Random Giveaway",
    description:
      "Fund a giveaway and allocate assistance to eligible recipients through a transparent selection process.",
    icon: "✳",
    path: "/random-giveaway",
    action: "Explore Random Giveaway",
    className: "random"
  },
  {
    number: "03",
    title: "Campaigns",
    description:
      "Organise and manage financial distribution campaigns for a defined group of beneficiaries.",
    icon: "▤",
    path: "/campaigns",
    action: "Explore Campaigns",
    className: "campaign"
  },
  {
    number: "04",
    title: "Corporate & Sponsorship",
    description:
      "Enable businesses, organisations and sponsors to distribute rewards and financial assistance.",
    icon: "▣",
    path: "/corporate-giveaways",
    action: "Explore Corporate Services",
    className: "corporate"
  }
];

function UserDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPath =
    typeof window !== "undefined" ? window.location.pathname : "/dashboard";

  const navigate = (path) => {
    window.location.href = path;
  };

  return (
    <div className="gd-dashboard">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="gd-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`gd-sidebar ${sidebarOpen ? "gd-sidebar-open" : ""}`}>

        <a href="/dashboard" className="gd-brand">
          <span className="gd-brand-icon">G</span>
          <span>
            <strong>GIVEAWAY</strong>
            <small>Give a Little. Change a Life.</small>
          </span>
        </a>

        <div className="gd-sidebar-user">
          <div className="gd-avatar">U</div>
          <div className="gd-user-info">
            <strong>My Account</strong>
            <span>Personal dashboard</span>
          </div>
        </div>

        <nav className="gd-navigation">
          {menuGroups.map((group) => (
            <div className="gd-nav-group" key={group.title}>
              <p className="gd-nav-heading">{group.title}</p>

              {group.items.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`gd-nav-link ${
                    currentPath === item.path ? "active" : ""
                  }`}
                >
                  <span className="gd-nav-icon">{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="gd-sidebar-bottom">
          <a href="/how-it-works">How GIVEAWAY Works</a>
          <a href="/contact">Contact Us</a>
          <a href="/login" className="gd-logout">↪ Sign Out</a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="gd-main">

        {/* TOP HEADER */}
        <header className="gd-header">
          <div className="gd-header-left">
            <button
              className="gd-menu-button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
            >
              ☰
            </button>

            <div>
              <span className="gd-breadcrumb">My Account / Dashboard</span>
              <h1>Dashboard</h1>
            </div>
          </div>

          <div className="gd-header-actions">
            <a
              href="/notifications"
              className="gd-header-notification"
              aria-label="Notifications"
              title="Notifications"
            >
              ♧
            </a>

            <a href="/profile-settings" className="gd-header-profile">
              <span className="gd-small-avatar">U</span>
              <span>My Account</span>
              <span>⌄</span>
            </a>
          </div>
        </header>

        <div className="gd-content">

          {/* WELCOME */}
          <section className="gd-welcome">
            <div className="gd-welcome-content">
              <span className="gd-eyebrow">YOUR GIVEAWAY ACCOUNT</span>
              <h2>Welcome to your dashboard.</h2>
              <p>
                Give directly, organise distributions, support campaigns
                and receive financial assistance — all from one account.
              </p>

              <div className="gd-welcome-actions">
                <a href="/direct-giveaway" className="gd-primary-button">
                  Start Giving <span>→</span>
                </a>
                <a href="/received-giveaways" className="gd-secondary-button">
                  View Received Giveaways
                </a>
              </div>
            </div>

            <div className="gd-welcome-art">
              <div className="gd-art-circle gd-circle-one"></div>
              <div className="gd-art-circle gd-circle-two"></div>
              <div className="gd-gift-box">
                <span>G</span>
              </div>
              <div className="gd-art-caption">
                <strong>Give a Little.</strong>
                <span>Change Someone's Life.</span>
              </div>
            </div>
          </section>

          {/* ACCOUNT SHORTCUTS */}
          <section className="gd-account-strip">
            <div>
              <span className="gd-strip-icon">▦</span>
              <div>
                <small>Your unique account identity</small>
                <strong>GIVEAWAY ID</strong>
              </div>
            </div>

            <a href="/my-giveaway-id">
              View My ID <span>→</span>
            </a>
          </section>

          {/* SERVICES */}
          <section className="gd-section">
            <div className="gd-section-heading">
              <div>
                <span className="gd-eyebrow">WHAT WOULD YOU LIKE TO DO?</span>
                <h2>Explore GIVEAWAY Services</h2>
                <p>Choose a service to get started.</p>
              </div>
            </div>

            <div className="gd-service-grid">
              {services.map((service) => (
                <article
                  className={`gd-service-card ${service.className}`}
                  key={service.number}
                >
                  <div className="gd-service-top">
                    <span className="gd-service-number">
                      {service.number}
                    </span>
                    <span className="gd-service-icon">
                      {service.icon}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href={service.path} className="gd-service-link">
                    {service.action} <span>→</span>
                  </a>
                </article>
              ))}
            </div>
          </section>

          {/* QUICK ACCESS */}
          <section className="gd-section">
            <div className="gd-section-heading">
              <div>
                <span className="gd-eyebrow">YOUR ACCOUNT</span>
                <h2>Quick Access</h2>
                <p>Manage your account and activities.</p>
              </div>
            </div>

            <div className="gd-quick-grid">
              <a href="/profile-settings" className="gd-quick-card">
                <span>♙</span>
                <strong>My Profile</strong>
                <small>Manage your personal details</small>
                <b>→</b>
              </a>

              <a href="/account-verification" className="gd-quick-card">
                <span>✓</span>
                <strong>Verification</strong>
                <small>Manage identity verification</small>
                <b>→</b>
              </a>

              <a href="/transactions" className="gd-quick-card">
                <span>⇄</span>
                <strong>Transactions</strong>
                <small>View your financial records</small>
                <b>→</b>
              </a>

              <a href="/notifications" className="gd-quick-card">
                <span>♧</span>
                <strong>Notifications</strong>
                <small>Stay updated on your account</small>
                <b>→</b>
              </a>
            </div>
          </section>

          {/* ACCOUNT GUIDANCE */}
          <section className="gd-info-panel">
            <div className="gd-info-icon">i</div>
            <div>
              <h3>Getting started with GIVEAWAY</h3>
              <p>
                Complete your profile, review your account verification
                requirements and obtain your unique GIVEAWAY ID. You can
                then use the available services according to their eligibility
                and verification requirements.
              </p>
              <a href="/how-it-works">Learn how it works →</a>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="gd-footer">
            <span>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</span>
            <div>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/help-support">Support</a>
            </div>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
