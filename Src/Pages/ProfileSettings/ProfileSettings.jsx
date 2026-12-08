
import React, { useState } from "react";
import "./ProfileSettings.css";

function ProfileSettings() {
  const [activeTab, setActiveTab] = useState("personal");
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "Jonathan",
    lastName: "Afituwho",
    email: "jonathan@example.com",
    phone: "",
    username: "jonathan",
    accountType: "Individual",
    country: "Nigeria",
    state: "Delta State",
    bio: ""
  });

  const [notifications, setNotifications] = useState({
    email: true,
    account: true,
    assistance: true,
    giving: true,
    promotions: false
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const updateProfile = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    setMessage(
      "Your changes are currently saved in this demo session only. Server saving will be enabled after backend integration."
    );
  };

  const handleNotificationSave = () => {
    setMessage(
      "Your notification preferences have been updated in this demo session only."
    );
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!security.currentPassword || !security.newPassword) {
      setMessage("Please complete all password fields.");
      return;
    }

    if (security.newPassword.length < 8) {
      setMessage("Your new password must contain at least 8 characters.");
      return;
    }

    if (security.newPassword !== security.confirmPassword) {
      setMessage("Your new passwords do not match.");
      return;
    }

    setMessage(
      "Password validation passed. Actual password changes require authentication backend integration."
    );

    setSecurity({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const tabs = [
    { id: "personal", label: "Personal Information" },
    { id: "security", label: "Password & Security" },
    { id: "notifications", label: "Notifications" },
    { id: "account", label: "Account Management" }
  ];

  return (
    <div className="profile-settings-page">
      <header className="settings-header">
        <div className="settings-header-inner">
          <a href="/" className="settings-logo">
            GIVE<span>AWAY</span>
          </a>

          <nav className="settings-nav">
            <a href="/">Home</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
          </nav>

          <a href="/dashboard" className="settings-dashboard-link">
            Dashboard
          </a>
        </div>
      </header>

      <main className="settings-main">
        <div className="settings-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/dashboard">Dashboard</a>
          <span>/</span>
          <strong>Profile Settings</strong>
        </div>

        <section className="settings-heading">
          <div>
            <span className="settings-eyebrow">ACCOUNT MANAGEMENT</span>
            <h1>Profile Settings</h1>
            <p>
              Manage your personal information, security and account
              preferences.
            </p>
          </div>

          <div className="profile-status">
            <span className="status-dot"></span>
            Account Settings
          </div>
        </section>

        {message && (
          <div className="settings-message" role="status">
            <span>{message}</span>
            <button onClick={() => setMessage("")} aria-label="Dismiss message">
              ×
            </button>
          </div>
        )}

        <div className="settings-layout">
          <aside className="settings-sidebar">
            <div className="settings-user-card">
              <div className="settings-avatar">
                {profile.firstName.charAt(0)}
                {profile.lastName.charAt(0)}
              </div>

              <h3>
                {profile.firstName} {profile.lastName}
              </h3>
              <p>@{profile.username}</p>
              <span className="account-type-badge">
                {profile.accountType}
              </span>
            </div>

            <div className="settings-menu">
              <span className="settings-menu-title">SETTINGS MENU</span>

              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={
                    activeTab === tab.id
                      ? "settings-menu-item active"
                      : "settings-menu-item"
                  }
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMessage("");
                  }}
                >
                  <span>{tab.label}</span>
                  <span className="menu-arrow">›</span>
                </button>
              ))}
            </div>

            <div className="settings-help-card">
              <h4>Need assistance?</h4>
              <p>Our support team is available to help with your account.</p>
              <a href="/contact">Contact Support →</a>
            </div>
          </aside>

          <section className="settings-content">
            {activeTab === "personal" && (
              <div className="settings-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Personal Information</h2>
                    <p>
                      Update the information associated with your GIVEAWAY
                      account.
                    </p>
                  </div>
                </div>

                <div className="profile-photo-section">
                  <div className="large-avatar">
                    {profile.firstName.charAt(0)}
                    {profile.lastName.charAt(0)}
                  </div>

                  <div>
                    <h3>Profile Identity</h3>
                    <p>
                      Your initials are currently being used as your profile
                      image.
                    </p>
                    <span className="photo-note">
                      Profile photo uploads will be available after backend
                      integration.
                    </span>
                  </div>
                </div>

                <form onSubmit={handleProfileSave}>
                  <div className="settings-form-grid">
                    <div className="settings-field">
                      <label>First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={profile.firstName}
                        onChange={updateProfile}
                        required
                      />
                    </div>

                    <div className="settings-field">
                      <label>Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={profile.lastName}
                        onChange={updateProfile}
                        required
                      />
                    </div>

                    <div className="settings-field">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={updateProfile}
                        required
                      />
                    </div>

                    <div className="settings-field">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profile.phone}
                        onChange={updateProfile}
                        placeholder="+234 000 000 0000"
                      />
                    </div>

                    <div className="settings-field">
                      <label>Username</label>
                      <input
                        type="text"
                        name="username"
                        value={profile.username}
                        onChange={updateProfile}
                        required
                      />
                    </div>

                    <div className="settings-field">
                      <label>Account Type</label>
                      <select
                        name="accountType"
                        value={profile.accountType}
                        onChange={updateProfile}
                      >
                        <option>Individual</option>
                        <option>Organisation</option>
                        <option>Business / Sponsor</option>
                      </select>
                    </div>

                    <div className="settings-field">
                      <label>Country</label>
                      <select
                        name="country"
                        value={profile.country}
                        onChange={updateProfile}
                      >
                        <option>Nigeria</option>
                        <option>Ghana</option>
                        <option>South Africa</option>
                        <option>Kenya</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="settings-field">
                      <label>State</label>
                      <input
                        type="text"
                        name="state"
                        value={profile.state}
                        onChange={updateProfile}
                        placeholder="Enter your state"
                      />
                    </div>

                    <div className="settings-field full-width">
                      <label>About Me</label>
                      <textarea
                        name="bio"
                        value={profile.bio}
                        onChange={updateProfile}
                        placeholder="Write a short introduction about yourself..."
                        rows="4"
                      ></textarea>
                    </div>
                  </div>

                  <div className="settings-form-actions">
                    <button
                      type="button"
                      className="settings-cancel-btn"
                      onClick={() => window.location.reload()}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="settings-save-btn">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "security" && (
              <div className="settings-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Password & Security</h2>
                    <p>
                      Keep your account secure by maintaining a strong
                      password.
                    </p>
                  </div>
                </div>

                <div className="security-notice">
                  <span className="notice-icon">!</span>
                  <div>
                    <strong>Protect your account</strong>
                    <p>
                      Never share your password or verification codes with
                      anyone.
                    </p>
                  </div>
                </div>

                <form onSubmit={handlePasswordChange}>
                  <div className="settings-field password-field">
                    <label>Current Password</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={security.currentPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          currentPassword: e.target.value
                        })
                      }
                      placeholder="Enter current password"
                      required
                    />
                  </div>

                  <div className="settings-field password-field">
                    <label>New Password</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={security.newPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          newPassword: e.target.value
                        })
                      }
                      placeholder="Create a new password"
                      minLength="8"
                      required
                    />
                  </div>

                  <div className="settings-field password-field">
                    <label>Confirm New Password</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={security.confirmPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          confirmPassword: e.target.value
                        })
                      }
                      placeholder="Confirm your new password"
                      required
                    />
                  </div>

                  <label className="show-password-option">
                    <input
                      type="checkbox"
                      checked={showPassword}
                      onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    Show passwords
                  </label>

                  <div className="settings-form-actions">
                    <button type="submit" className="settings-save-btn">
                      Update Password
                    </button>
                  </div>
                </form>

                <div className="security-extra">
                  <h3>Additional Security</h3>
                  <div className="security-extra-row">
                    <div>
                      <strong>Two-Factor Authentication</strong>
                      <p>
                        Add an extra layer of security to your account.
                      </p>
                    </div>
                    <span className="coming-soon">Coming Soon</span>
                  </div>
                  <div className="security-extra-row">
                    <div>
                      <strong>Active Sessions</strong>
                      <p>Review devices currently signed into your account.</p>
                    </div>
                    <span className="coming-soon">Coming Soon</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="settings-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Notification Preferences</h2>
                    <p>
                      Choose the types of updates you would like to receive.
                    </p>
                  </div>
                </div>

                <div className="notification-settings-list">
                  {[
                    {
                      id: "email",
                      title: "Email Notifications",
                      description:
                        "Receive important updates through your email."
                    },
                    {
                      id: "account",
                      title: "Account Updates",
                      description:
                        "Security alerts and important account information."
                    },
                    {
                      id: "assistance",
                      title: "Assistance Updates",
                      description:
                        "Updates about assistance requests and applications."
                    },
                    {
                      id: "giving",
                      title: "Giving Notifications",
                      description:
                        "Updates about giving activities and opportunities."
                    },
                    {
                      id: "promotions",
                      title: "News and Announcements",
                      description:
                        "Receive platform news and promotional updates."
                    }
                  ].map((item) => (
                    <div className="notification-setting-row" key={item.id}>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>

                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications[item.id]}
                          onChange={(e) =>
                            setNotifications({
                              ...notifications,
                              [item.id]: e.target.checked
                            })
                          }
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="settings-form-actions">
                  <button
                    className="settings-save-btn"
                    onClick={handleNotificationSave}
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {activeTab === "account" && (
              <div className="settings-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Account Management</h2>
                    <p>
                      Information and options relating to your GIVEAWAY
                      account.
                    </p>
                  </div>
                </div>

                <div className="account-management-card">
                  <div className="account-management-icon">✓</div>
                  <div>
                    <h3>Account Information</h3>
                    <p>
                      Your account settings are managed from this section.
                      Verification status and account records will appear
                      here once the account system is connected.
                    </p>
                  </div>
                </div>

                <div className="account-management-card">
                  <div className="account-management-icon">?</div>
                  <div>
                    <h3>Account Support</h3>
                    <p>
                      Contact the GIVEAWAY support team if you need help
                      accessing or managing your account.
                    </p>
                    <a href="/contact">Contact Support →</a>
                  </div>
                </div>

                <div className="danger-zone">
                  <h3>Danger Zone</h3>
                  <p>
                    If you no longer wish to use GIVEAWAY, contact support
                    to request account closure and data deletion, subject
                    to applicable legal requirements.
                  </p>
                  <a href="/contact" className="danger-request-btn">
                    Request Account Closure
                  </a>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="settings-footer">
        <div className="settings-footer-inner">
          <a href="/" className="settings-logo">
            GIVE<span>AWAY</span>
          </a>
          <p>Making generosity meaningful.</p>
          <span>© {new Date().getFullYear()} GIVEAWAY. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default ProfileSettings;
