
import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import "./SupportTicket.css";

const categories = [
  "Account & Login",
  "Account Verification / KYC",
  "Payments & Deposits",
  "Withdrawals",
  "Direct Giveaway",
  "Random Giveaway",
  "Campaigns",
  "Corporate Giveaway",
  "Received Giveaway",
  "Wallet & Balance",
  "Technical Issue",
  "Other"
];

const priorities = ["Low", "Normal", "High", "Urgent"];

const statusLabel = (status) => {
  const labels = {
    open: "Open",
    pending: "Pending",
    in_progress: "In Progress",
    awaiting_user: "Awaiting Your Reply",
    resolved: "Resolved",
    closed: "Closed"
  };
  return labels[status] || status;
};

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleString()
    : "Not available";

export default function SupportTickets() {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [replying, setReplying] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [form, setForm] = useState({
    category: "Account & Login",
    priority: "Normal",
    subject: "",
    message: ""
  });

  const [reply, setReply] = useState("");

  useEffect(() => {
    getUserAndTickets();
  }, []);

  async function getUserAndTickets() {
    setLoading(true);
    setError("");

    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData?.user) {
      setError("Please log in to access your support tickets.");
      setLoading(false);
      return;
    }

    setUser(authData.user);
    await loadTickets(authData.user.id);
    setLoading(false);
  }

  async function loadTickets(userId = user?.id) {
    if (!userId) return;

    const { data, error: ticketError } = await supabase
      .from("support_tickets")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (ticketError) {
      setError(ticketError.message);
      return;
    }

    setTickets(data || []);
  }

  async function openTicket(ticket) {
    setSelectedTicket(ticket);
    setMessages([]);
    setReply("");
    setError("");
    setLoadingMessages(true);

    const { data, error: messageError } = await supabase
      .from("support_ticket_messages")
      .select("*")
      .eq("ticket_id", ticket.id)
      .order("created_at", { ascending: true });

    if (messageError) {
      setError(messageError.message);
    } else {
      setMessages(data || []);
    }

    setLoadingMessages(false);
  }

  async function createTicket(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("Please log in before submitting a ticket.");
      return;
    }

    if (!form.subject.trim() || !form.message.trim()) {
      setError("Please complete the subject and message fields.");
      return;
    }

    if (form.subject.trim().length < 5) {
      setError("Your subject must contain at least 5 characters.");
      return;
    }

    setSubmitting(true);

    const reference =
      "GW-SUP-" +
      Date.now().toString(36).toUpperCase();

    const { data: ticket, error: insertError } = await supabase
      .from("support_tickets")
      .insert({
        user_id: user.id,
        reference,
        category: form.category,
        priority: form.priority.toLowerCase(),
        subject: form.subject.trim(),
        status: "open"
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setSubmitting(false);
      return;
    }

    const { error: messageError } = await supabase
      .from("support_ticket_messages")
      .insert({
        ticket_id: ticket.id,
        sender_id: user.id,
        sender_type: "user",
        message: form.message.trim()
      });

    if (messageError) {
      setError(
        "The ticket was created, but the first message could not be saved. Please open the ticket and try again."
      );
      await loadTickets();
      setSubmitting(false);
      return;
    }

    setForm({
      category: "Account & Login",
      priority: "Normal",
      subject: "",
      message: ""
    });

    setShowForm(false);
    setSuccess("Your support ticket has been submitted successfully.");

    await loadTickets();

    setSubmitting(false);
    await openTicket(ticket);
  }

  async function sendReply(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!reply.trim() || !selectedTicket || !user) return;

    if (["resolved", "closed"].includes(selectedTicket.status)) {
      setError("This ticket is closed. Reopen it before sending a reply.");
      return;
    }

    setReplying(true);

    const { error: replyError } = await supabase
      .from("support_ticket_messages")
      .insert({
        ticket_id: selectedTicket.id,
        sender_id: user.id,
        sender_type: "user",
        message: reply.trim()
      });

    if (replyError) {
      setError(replyError.message);
      setReplying(false);
      return;
    }

    const { error: updateError } = await supabase
      .from("support_tickets")
      .update({ status: "open" })
      .eq("id", selectedTicket.id)
      .eq("user_id", user.id);

    if (updateError) {
      setError("Your reply was sent, but the ticket status could not be updated.");
    }

    setReply("");
    setSuccess("Your reply has been sent.");

    await loadTickets();
    await openTicket({
      ...selectedTicket,
      status: "open"
    });

    setReplying(false);
  }

  async function closeTicket() {
    if (!selectedTicket || !user) return;

    const confirmed = window.confirm(
      "Are you sure you want to close this support ticket?"
    );

    if (!confirmed) return;

    const { error: closeError } = await supabase
      .from("support_tickets")
      .update({ status: "closed" })
      .eq("id", selectedTicket.id)
      .eq("user_id", user.id);

    if (closeError) {
      setError(closeError.message);
      return;
    }

    const updated = { ...selectedTicket, status: "closed" };
    setSelectedTicket(updated);
    setSuccess("Your support ticket has been closed.");
    await loadTickets();
  }

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.subject?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.reference?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || ticket.status === filter;

    return matchesSearch && matchesFilter;
  });

  const openCount = tickets.filter(
    (t) => ["open", "pending", "in_progress", "awaiting_user"].includes(t.status)
  ).length;

  const resolvedCount = tickets.filter(
    (t) => ["resolved", "closed"].includes(t.status)
  ).length;

  if (loading) {
    return (
      <div className="support-page">
        <div className="support-loading">Loading your support centre...</div>
      </div>
    );
  }

  return (
    <div className="support-page">
      <div className="support-container">

        <div className="support-header">
          <div>
            <span className="support-eyebrow">HELP CENTRE</span>
            <h1>Support Tickets</h1>
            <p>
              Contact our support team and keep track of every enquiry
              or issue you report.
            </p>
          </div>

          {!selectedTicket && (
            <button
              className="support-primary-btn"
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setSuccess("");
              }}
            >
              + Create New Ticket
            </button>
          )}
        </div>

        {error && <div className="support-alert error">{error}</div>}
        {success && <div className="support-alert success">{success}</div>}

        {!selectedTicket && (
          <>
            <div className="support-stats">
              <div className="support-stat-card">
                <span>Total Tickets</span>
                <strong>{tickets.length}</strong>
              </div>
              <div className="support-stat-card">
                <span>Active Tickets</span>
                <strong>{openCount}</strong>
              </div>
              <div className="support-stat-card">
                <span>Resolved / Closed</span>
                <strong>{resolvedCount}</strong>
              </div>
            </div>

            {showForm && (
              <form className="support-form" onSubmit={createTicket}>
                <div className="support-form-heading">
                  <div>
                    <h2>Create a Support Ticket</h2>
                    <p>Describe the issue so our team can assist you.</p>
                  </div>
                  <button
                    type="button"
                    className="support-close-btn"
                    onClick={() => setShowForm(false)}
                  >
                    ×
                  </button>
                </div>

                <label>Issue Category</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <label>Priority Level</label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                >
                  {priorities.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <label>Subject</label>
                <input
                  type="text"
                  maxLength="150"
                  placeholder="Briefly describe your issue"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  required
                />

                <label>Message</label>
                <textarea
                  rows="6"
                  maxLength="5000"
                  placeholder="Explain your issue in detail..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  required
                />

                <div className="support-form-footer">
                  <span>{form.message.length}/5000 characters</span>
                  <button
                    type="submit"
                    className="support-primary-btn"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Ticket"}
                  </button>
                </div>
              </form>
            )}

            <div className="support-list-heading">
              <div>
                <h2>Your Tickets</h2>
                <p>View and manage your support requests.</p>
              </div>
            </div>

            <div className="support-toolbar">
              <input
                type="search"
                placeholder="Search by subject or ticket reference..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Tickets</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="awaiting_user">Awaiting Your Reply</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="support-ticket-list">
              {filteredTickets.length === 0 ? (
                <div className="support-empty">
                  <div className="support-empty-icon">?</div>
                  <h3>No support tickets found</h3>
                  <p>
                    Your submitted support requests will appear here.
                  </p>
                </div>
              ) : (
                filteredTickets.map((ticket) => (
                  <button
                    className="support-ticket-card"
                    key={ticket.id}
                    onClick={() => openTicket(ticket)}
                  >
                    <div className="support-ticket-main">
                      <span className="support-ticket-reference">
                        {ticket.reference}
                      </span>
                      <h3>{ticket.subject}</h3>
                      <p>
                        {ticket.category} · Created {formatDate(ticket.created_at)}
                      </p>
                    </div>

                    <div className="support-ticket-side">
                      <span className={`support-status ${ticket.status}`}>
                        {statusLabel(ticket.status)}
                      </span>
                      <span className="support-ticket-arrow">›</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </>
        )}

        {selectedTicket && (
          <div className="support-conversation">
            <button
              className="support-back-btn"
              onClick={() => {
                setSelectedTicket(null);
                setMessages([]);
                setError("");
                setSuccess("");
              }}
            >
              ← Back to Tickets
            </button>

            <div className="support-conversation-header">
              <div>
                <span className="support-ticket-reference">
                  {selectedTicket.reference}
                </span>
                <h2>{selectedTicket.subject}</h2>
                <p>
                  {selectedTicket.category} · Created{" "}
                  {formatDate(selectedTicket.created_at)}
                </p>
              </div>

              <span className={`support-status ${selectedTicket.status}`}>
                {statusLabel(selectedTicket.status)}
              </span>
            </div>

            <div className="support-conversation-info">
              <div>
                <span>Priority</span>
                <strong>{selectedTicket.priority}</strong>
              </div>
              <div>
                <span>Ticket Reference</span>
                <strong>{selectedTicket.reference}</strong>
              </div>
            </div>

            <div className="support-messages">
              {loadingMessages ? (
                <p className="support-message-loading">
                  Loading conversation...
                </p>
              ) : messages.length === 0 ? (
                <p className="support-message-loading">
                  No messages are available.
                </p>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`support-message ${
                      message.sender_type === "admin"
                        ? "admin-message"
                        : "user-message"
                    }`}
                  >
                    <div className="support-message-top">
                      <strong>
                        {message.sender_type === "admin"
                          ? "GIVEAWAY Support"
                          : "You"}
                      </strong>
                      <span>{formatDate(message.created_at)}</span>
                    </div>
                    <p>{message.message}</p>
                  </div>
                ))
              )}
            </div>

            {!["resolved", "closed"].includes(selectedTicket.status) ? (
              <form className="support-reply-form" onSubmit={sendReply}>
                <label>Write a Reply</label>
                <textarea
                  rows="4"
                  maxLength="5000"
                  placeholder="Type your message here..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="support-primary-btn"
                  disabled={replying || !reply.trim()}
                >
                  {replying ? "Sending..." : "Send Reply"}
                </button>
              </form>
            ) : (
              <div className="support-closed-notice">
                This ticket is {selectedTicket.status}. You cannot reply to it.
                Contact support to request further assistance.
              </div>
            )}

            {!["closed", "resolved"].includes(selectedTicket.status) && (
              <button
                className="support-resolve-btn"
                onClick={closeTicket}
              >
                Mark Ticket as Closed
              </button>
            )}
          </div>
        )}

        <div className="support-bottom-note">
          <h3>Need additional assistance?</h3>
          <p>
            Please include your ticket reference whenever you contact
            GIVEAWAY about an existing support request.
          </p>
          <a href="/help-support">Visit Help & Support</a>
        </div>

      </div>
    </div>
  );
}
