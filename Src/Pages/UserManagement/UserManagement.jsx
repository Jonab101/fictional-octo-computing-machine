
import React, { useMemo, useState } from "react";
import "./UserManagement.css";

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Users");

  const users = [];

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        `${user.name} ${user.email} ${user.giveawayId}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All Users" || user.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <div className="admin-users-page">
      <header className="admin-users-header">
        <div>
          <span className="admin-users-breadcrumb">
            ADMINISTRATION / USER MANAGEMENT
          </span>
          <h1>User Management</h1>
          <p>
            View, monitor and manage all registered GIVEAWAY users.
          </p>
        </div>

        <div className="admin-users-header-actions">
          <button
            className="admin-users-secondary-btn"
            type="button"
            disabled
            title="Connect the backend to refresh live records"
          >
            ↻ Refresh
          </button>
          <button
            className="admin-users-primary-btn"
            type="button"
            disabled
            title="User registration is handled through the public registration page"
          >
            + Add User
          </button>
        </div>
      </header>

      <section className="admin-users-stat-grid">
        <div className="admin-users-stat-card">
          <div className="admin-users-stat-top">
            <span>Total Registered Users</span>
            <div className="admin-users-stat-icon blue">♙</div>
          </div>
          <strong>—</strong>
          <small>All registered accounts</small>
        </div>

        <div className="admin-users-stat-card">
          <div className="admin-users-stat-top">
            <span>Active Accounts</span>
            <div className="admin-users-stat-icon green">✓</div>
          </div>
          <strong>—</strong>
          <small>Accounts currently active</small>
        </div>

        <div className="admin-users-stat-card">
          <div className="admin-users-stat-top">
            <span>Pending Verification</span>
            <div className="admin-users-stat-icon orange">◷</div>
          </div>
          <strong>—</strong>
          <small>Awaiting account verification</small>
        </div>

        <div className="admin-users-stat-card">
          <div className="admin-users-stat-top">
            <span>Suspended Accounts</span>
            <div className="admin-users-stat-icon red">!</div>
          </div>
          <strong>—</strong>
          <small>Accounts currently suspended</small>
        </div>
      </section>

      <section className="admin-users-panel">
        <div className="admin-users-panel-heading">
          <div>
            <h2>Registered Users</h2>
            <p>Manage user accounts and review account information.</p>
          </div>
          <span className="admin-users-record-count">
            {filteredUsers.length} records
          </span>
        </div>

        <div className="admin-users-toolbar">
          <div className="admin-users-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search name, email or GIVEAWAY ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter users by status"
          >
            <option>All Users</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
            <option>Restricted</option>
          </select>
        </div>

        <div className="admin-users-table-wrap">
          <table className="admin-users-table">
            <thead>
              <tr>
                <th>USER</th>
                <th>GIVEAWAY ID</th>
                <th>EMAIL ADDRESS</th>
                <th>DATE REGISTERED</th>
                <th>ACCOUNT STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="admin-users-empty-cell">
                    <div className="admin-users-empty">
                      <div className="admin-users-empty-icon">♙</div>
                      <h3>No user records available</h3>
                      <p>
                        Live registered-user records will appear here
                        when the platform backend is connected.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.giveawayId}</td>
                    <td>{user.email}</td>
                    <td>{user.registeredAt}</td>
                    <td>
                      <span className={`admin-user-status ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="admin-user-view-btn">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-users-table-footer">
          <span>Showing {filteredUsers.length} of {users.length} users</span>
          <span>Live data connection required</span>
        </div>
      </section>

      <section className="admin-users-information">
        <div className="admin-users-info-icon">i</div>
        <div>
          <h3>Administrator controls</h3>
          <p>
            Account suspension, restriction, restoration, profile
            updates and user record access must be authorised and
            recorded by the secure backend. Administrator actions
            should also be written to the audit log.
          </p>
        </div>
      </section>
    </div>
  );
}
