
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const navigation = [
  {
    heading: "OVERVIEW",
    items: [
      { label: "Dashboard", path: "/admin", icon: "▦" }
    ]
  },
  {
    heading: "USER MANAGEMENT",
    items: [
      { label: "All Users", path: "/admin/users", icon: "♙" },
      { label: "KYC Verification", path: "/admin/kyc", icon: "✓" },
      { label: "Admin Users & Roles", path: "/admin/administrators", icon: "♧" }
    ]
  },
  {
    heading: "GIVEAWAY OPERATIONS",
    items: [
      { label: "Direct Giveaways", path: "/admin/direct-giveaways", icon: "⇄" },
      { label: "Random Giveaways", path: "/admin/random-giveaways", icon: "✧" },
      { label: "Random Draw Records", path: "/admin/random-draws", icon: "◉" }
    ]
  },
  {
    heading: "CAMPAIGN MANAGEMENT",
    items: [
      { label: "All Campaigns", path: "/admin/campaigns", icon: "▤" },
      { label: "Campaign Reviews", path: "/admin/campaign-reviews", icon: "⌕" }
    ]
  },
  {
    heading: "CORPORATE & SPONSORSHIP",
    items: [
      { label: "Corporate Giveaways", path: "/admin/corporate", icon: "▣" },
      { label: "Sponsorship Enquiries", path: "/admin/sponsorships", icon: "♡" },
      { label: "Partnership Enquiries", path: "/admin/partnerships", icon: "♧" }
    ]
  },
  {
    heading: "FINANCIAL OPERATIONS",
    items: [
      { label: "Payments & Deposits", path: "/admin/payments", icon: "＋" },
      { label: "Withdrawals & Payouts", path: "/admin/withdrawals", icon: "↗" },
      { label: "Wallet Management", path: "/admin/wallets", icon: "▱" },
      { label: "Transaction Reconciliation", path: "/admin/reconciliation", icon: "⇄" }
    ]
  },
  {
    heading: "SUPPORT & SAFETY",
    items: [
      { label: "Support Tickets", path: "/admin/support-tickets", icon: "✉" },
      { label: "Disputes & Complaints", path: "/admin/disputes", icon: "⚑" },
      { label: "Reports & Fraud Monitoring", path: "/admin/fraud-reports", icon: "⌁" }
    ]
  },
  {
    heading: "ANALYTICS",
    items: [
      { label: "Reports & Analytics", path: "/admin/analytics", icon: "▥" }
    ]
  },
  {
    heading: "PLATFORM ADMINISTRATION",
    items: [
      { label: "Platform Settings", path: "/admin/settings", icon: "⚙" },
      { label: "Audit Logs", path: "/admin/audit-logs", icon: "≡" }
    ]
  }
];

const statistics = [
  { label: "Registered Users", value: "—", icon: "♙", color: "purple" },
  { label: "Campaign Records", value: "—", icon: "▤", color: "blue" },
  { label: "Support Tickets", value: "—", icon: "✉", color: "orange" },
  { label: "KYC Submissions", value: "—", icon: "✓", color: "green" },
  { label: "Corporate Requests", value: "—", icon: "▣", color: "pink" },
  { label: "Distribution Records", value: "—", icon: "⇄", color: "teal" }
];

const quickActions = [
  {
    label: "Manage Users",
    description: "View and manage registered accounts",
    path: "/admin/users"
  },
  {
    label: "Review KYC",
    description: "Review account verification submissions",
    path: "/admin/kyc"
  },
  {
    label: "Manage Campaigns",
    description: "Review and manage campaigns",
    path: "/admin/campaigns"
  },
  {
    label: "Support Tickets",
    description: "Manage customer enquiries",
    path: "/admin/support-tickets"
  },
  {
    label: "Payment Operations",
    description: "Review payment and payout activity",
    path: "/admin/payments"
  },
  {
    label: "Platform Reports",
    description: "View operational reports",
    path: "/admin/analytics"
  }
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    // Authentication logout will be connected to Firebase.
    navigate("/login");
  }

  return (
    <div className="admin-layout">

      {sidebarOpen && (
        <button
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="admin-brand">
          <div className="admin-brand-mark">G</div>

          <div>
            <strong>GIVEAWAY</strong>
            <span>ADMINISTRATION</span>
          </div>

          <button
            className="admin-mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="admin-sidebar-label">MAIN MENU</div>

        <nav className="admin-navigation">
          {navigation.map((group) => (
            <div className="admin-nav-group" key={group.heading}>

              <div className="admin-nav-heading">
                {group.heading}
              </div>

              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `admin-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <span className="admin-nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}

            </div>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">

          <div className="admin-security-note">
            <span>●</span>
            Secure Admin Workspace
          </div>

          <button
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <span>↪</span> Sign Out
          </button>

        </div>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">

          <div className="admin-topbar-left">

            <button
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>

            <div>
              <span className="admin-topbar-caption">
                ADMINISTRATION
              </span>
              <h2>Dashboard Overview</h2>
            </div>

          </div>

          <div className="admin-topbar-right">

            <div className="admin-live-status">
              <span></span>
              Admin Workspace
            </div>

            <div className="admin-user-chip">
              <div className="admin-avatar">A</div>

              <div>
                <strong>Administrator</strong>
                <span>Admin Account</span>
              </div>
            </div>

          </div>

        </header>

        <div className="admin-content">

          <section className="admin-welcome">

            <div>
              <span className="admin-welcome-tag">
                CONTROL CENTRE
              </span>

              <h1>Welcome to GIVEAWAY Admin</h1>

              <p>
                Manage users, giveaway operations, campaigns,
                corporate distributions, payments and platform activities
                from one central administration workspace.
              </p>
            </div>

            <button
              className="admin-refresh-btn"
              onClick={() => window.location.reload()}
            >
              ↻ Refresh Page
            </button>

          </section>

          <section className="admin-section-heading">

            <div>
              <h2>Platform Overview</h2>
              <p>
                Summary statistics will appear here after the database
                connection is implemented.
              </p>
            </div>

            <span className="admin-data-label">
              AWAITING LIVE DATA CONNECTION
            </span>

          </section>

          <section className="admin-stat-grid">

            {statistics.map((stat) => (
              <div className="admin-stat-card" key={stat.label}>

                <div className={`admin-stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>

                <div className="admin-stat-label">
                  {stat.label}
                </div>

                <strong>{stat.value}</strong>

                <span className="admin-stat-foot">
                  Live data connection pending
                </span>

              </div>
            ))}

          </section>

          <section className="admin-operations-grid">

            <div className="admin-panel admin-quick-panel">

              <div className="admin-panel-heading">
                <div>
                  <h2>Quick Administration</h2>
                  <p>Open frequently used management areas.</p>
                </div>
              </div>

              <div className="admin-quick-grid">

                {quickActions.map((action) => (
                  <NavLink
                    to={action.path}
                    className="admin-quick-action"
                    key={action.path}
                  >
                    <strong>{action.label}</strong>
                    <span>{action.description}</span>
                    <span className="admin-quick-arrow">→</span>
                  </NavLink>
                ))}

              </div>

            </div>

            <div className="admin-panel admin-system-panel">

              <div className="admin-panel-heading">
                <div>
                  <h2>Workspace Information</h2>
                  <p>Administration workspace details.</p>
                </div>
              </div>

              <div className="admin-system-row">
                <span>Dashboard interface</span>
                <strong>Available</strong>
              </div>

              <div className="admin-system-row">
                <span>Navigation</span>
                <strong>Configured</strong>
              </div>

              <div className="admin-system-row">
                <span>Backend connection</span>
                <strong>Not connected</strong>
              </div>

              <div className="admin-system-row">
                <span>Authentication</span>
                <strong>Pending Firebase</strong>
              </div>

              <div className="admin-system-warning">
                Administrative operations will become available after
                authentication, database permissions and secure backend
                services are configured.
              </div>

            </div>

          </section>

          <section className="admin-panel admin-service-panel">

            <div className="admin-panel-heading">
              <div>
                <h2>Core Platform Services</h2>
                <p>
                  The four main services managed by GIVEAWAY.
                </p>
              </div>
            </div>

            <div className="admin-service-grid">

              <NavLink to="/admin/direct-giveaways">
                <span>⇄</span>
                <strong>Direct Giveaway</strong>
                <small>
                  Manage selected-recipient distributions.
                </small>
              </NavLink>

              <NavLink to="/admin/random-giveaways">
                <span>✧</span>
                <strong>Random Giveaway</strong>
                <small>
                  Manage eligibility, draws and allocation records.
                </small>
              </NavLink>

              <NavLink to="/admin/campaigns">
                <span>▤</span>
                <strong>Campaigns</strong>
                <small>
                  Review campaigns and beneficiary distributions.
                </small>
              </NavLink>

              <NavLink to="/admin/corporate">
                <span>▣</span>
                <strong>Corporate & Sponsorship</strong>
                <small>
                  Manage business distributions and sponsorships.
                </small>
              </NavLink>

            </div>

          </section>

          <footer className="admin-footer">
            <span>GIVEAWAY Administration</span>
            <span>Restricted access · Authorised personnel only</span>
          </footer>

        </div>
      </main>
    </div>
  );
}
