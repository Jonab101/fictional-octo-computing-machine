
import React, { useState } from "react";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    category: "assistance",
    title: "Assistance request update",
    message:
      "Your assistance request has been received. You will be notified when there is an update.",
    time: "Today, 10:30 AM",
    unread: true,
    icon: "🤝",
  },
  {
    id: 2,
    category: "account",
    title: "Welcome to GIVEAWAY",
    message:
      "Welcome to our community. Complete your profile to get started with the available platform features.",
    time: "Today, 9:15 AM",
    unread: true,
    icon: "👋",
  },
  {
    id: 3,
    category: "giving",
    title: "Giving programme announcement",
    message:
      "Stay informed about upcoming giving opportunities and their published participation requirements.",
    time: "Yesterday",
    unread: true,
    icon: "🎁",
  },
  {
    id: 4,
    category: "system",
    title: "Platform information",
    message:
      "Visit our Help and Support section if you need assistance using the GIVEAWAY platform.",
    time: "Yesterday",
    unread: false,
    icon: "📢",
  },
  {
    id: 5,
    category: "account",
    title: "Protect your account",
    message:
      "Keep your password private and never share your account verification codes with anyone.",
    time: "2 days ago",
    unread: false,
    icon: "🔐",
  },
  {
    id: 6,
    category: "sponsorship",
    title: "Sponsorship information",
    message:
      "Explore the sponsorship section to learn how businesses and organisations can support eligible initiatives.",
    time: "3 days ago",
    unread: false,
    icon: "⭐",
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "read", label: "Read" },
  { id: "assistance", label: "Assistance" },
  { id: "account", label: "Account" },
  { id: "giving", label: "Giving" },
  { id: "sponsorship", label: "Sponsorship" },
  { id: "system", label: "System" },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "unread" && notification.unread) ||
      (activeFilter === "read" && !notification.unread) ||
      notification.category === activeFilter;

    const matchesSearch =
      notification.title.toLowerCase().includes(search.toLowerCase()) ||
      notification.message.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
    setShowMenu(false);
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setShowMenu(false);
  };

  const getCategoryName = (category) => {
    const names = {
      assistance: "Assistance",
      account: "Account",
      giving: "Giving",
      sponsorship: "Sponsorship",
      system: "Platform Update",
    };

    return names[category] || "Notification";
  };

  return (
    <div className="notifications-page">

      {/* HEADER */}
      <header className="notifications-header">
        <div className="notifications-header-inner">

          <a href="/" className="notifications-logo">
            <span className="notifications-logo-icon">G</span>
            <span>GIVEAWAY</span>
          </a>

          <nav className="notifications-nav">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/contact">Contact</a>
          </nav>

          <div className="notifications-header-actions">
            <a
              href="/notifications"
              className="notifications-bell active"
              aria-label="Notifications"
            >
              ♧
              {unreadCount > 0 && (
                <span>{unreadCount > 9 ? "9+" : unreadCount}</span>
              )}
            </a>

            <a href="/profile" className="notifications-profile">
              <span>U</span>
              <small>My Account</small>
            </a>
          </div>

        </div>
      </header>

      {/* MAIN */}
      <main className="notifications-container">

        <div className="notifications-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span>Notifications</span>
        </div>

        {/* PAGE TITLE */}
        <div className="notifications-title-row">

          <div>
            <span className="notifications-eyebrow">
              YOUR ACCOUNT ACTIVITY
            </span>

            <h1>Notifications</h1>

            <p>
              Stay updated with important information and activities
              from your GIVEAWAY account.
            </p>
          </div>

          <div className="notifications-title-actions">

            <button
              className="notifications-mark-all"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              ✓ Mark all as read
            </button>

            <div className="notifications-menu-wrapper">
              <button
                className="notifications-menu-button"
                onClick={() => setShowMenu(!showMenu)}
                aria-label="More notification options"
              >
                ⋮
              </button>

              {showMenu && (
                <div className="notifications-dropdown">
                  <button onClick={markAllAsRead}>
                    Mark all as read
                  </button>

                  <button
                    onClick={clearAllNotifications}
                    className="notifications-delete-all"
                  >
                    Clear all notifications
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="notifications-summary">

          <div className="notification-summary-card">
            <div className="notification-summary-icon purple">
              <span>🔔</span>
            </div>

            <div>
              <small>Total Notifications</small>
              <h3>{notifications.length}</h3>
            </div>
          </div>

          <div className="notification-summary-card">
            <div className="notification-summary-icon gold">
              <span>✉</span>
            </div>

            <div>
              <small>Unread Notifications</small>
              <h3>{unreadCount}</h3>
            </div>
          </div>

          <div className="notification-summary-card">
            <div className="notification-summary-icon green">
              <span>✓</span>
            </div>

            <div>
              <small>Read Notifications</small>
              <h3>{notifications.length - unreadCount}</h3>
            </div>
          </div>

        </div>

        {/* NOTIFICATIONS PANEL */}
        <section className="notifications-panel">

          <div className="notifications-panel-header">
            <div>
              <h2>Recent Notifications</h2>
              <p>Your latest account updates and announcements.</p>
            </div>

            <div className="notifications-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search notifications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="notifications-filters">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={
                  activeFilter === filter.id ? "active" : ""
                }
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}

                {filter.id === "unread" && unreadCount > 0 && (
                  <span className="filter-count">{unreadCount}</span>
                )}
              </button>
            ))}
          </div>

          {/* NOTIFICATION LIST */}
          <div className="notifications-list">

            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (

                <article
                  key={notification.id}
                  className={`notification-item ${
                    notification.unread ? "unread" : ""
                  }`}
                >

                  <div className={`notification-item-icon ${notification.category}`}>
                    {notification.icon}
                  </div>

                  <div className="notification-item-content">

                    <div className="notification-item-top">
                      <span className="notification-category">
                        {getCategoryName(notification.category)}
                      </span>

                      {notification.unread && (
                        <span className="notification-unread-label">
                          New
                        </span>
                      )}
                    </div>

                    <h3>{notification.title}</h3>

                    <p>{notification.message}</p>

                    <span className="notification-time">
                      ◷ {notification.time}
                    </span>

                  </div>

                  <div className="notification-item-actions">

                    {notification.unread && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        aria-label="Mark notification as read"
                      >
                        ✓
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification.id)}
                      title="Delete notification"
                      aria-label="Delete notification"
                      className="notification-delete"
                    >
                      ×
                    </button>

                  </div>

                </article>

              ))
            ) : (

              <div className="notifications-empty">
                <div className="notifications-empty-icon">🔔</div>

                <h3>No notifications found</h3>

                <p>
                  {search
                    ? "Try another search term."
                    : "You don't have any notifications in this category right now."}
                </p>

                {(search || activeFilter !== "all") && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("all");
                    }}
                  >
                    View all notifications
                  </button>
                )}
              </div>

            )}

          </div>

          {/* FOOTER */}
          {notifications.length > 0 && (
            <div className="notifications-panel-footer">
              Showing {filteredNotifications.length} of{" "}
              {notifications.length} notifications
            </div>
          )}

        </section>

        {/* SECURITY NOTICE */}
        <div className="notifications-security">
          <span>🔐</span>

          <div>
            <h3>Stay Safe on GIVEAWAY</h3>

            <p>
              We will never ask you to disclose your password,
              banking PIN or verification code through a notification.
              Report suspicious messages through our official support channel.
            </p>
          </div>

          <a href="/contact">Get Help</a>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="notifications-footer">
        <p>© 2026 GIVEAWAY. All rights reserved.</p>

        <div>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
          <a href="/contact">Support</a>
        </div>
      </footer>

    </div>
  );
}

export default Notifications;
