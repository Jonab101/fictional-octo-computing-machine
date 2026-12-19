
import React, { useCallback, useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./MyGiveawayID.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function MyGiveawayID() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setError("Please log in to view your GIVEAWAY ID.");
        return;
      }

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, username, giveaway_id, created_at")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (!data?.giveaway_id) {
        throw new Error(
          "Your GIVEAWAY ID has not been generated yet. Please contact support."
        );
      }

      setProfile(data);
    } catch (err) {
      console.error("GIVEAWAY ID error:", err);
      setError(err.message || "Unable to load your GIVEAWAY ID.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const copyID = async () => {
    if (!profile?.giveaway_id) return;

    try {
      await navigator.clipboard.writeText(profile.giveaway_id);
      setMessage("Your GIVEAWAY ID has been copied.");
    } catch {
      setMessage("Copy was blocked by your browser. Please select and copy the ID manually.");
    }
  };

  const shareID = async () => {
    if (!profile?.giveaway_id) return;

    const shareText =
      `My GIVEAWAY ID is ${profile.giveaway_id}. ` +
      "Use this ID to identify me when sending a Direct Giveaway.";

    try {
      if (navigator.share) {
        await navigator.share({
          title: "My GIVEAWAY ID",
          text: shareText,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        setMessage("Your GIVEAWAY ID sharing message has been copied.");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setMessage("Unable to share right now. You can copy your ID instead.");
      }
    }
  };

  return (
    <main className="my-gid-page">
      <div className="my-gid-container">
        <header className="my-gid-header">
          <div>
            <span className="my-gid-eyebrow">YOUR ACCOUNT IDENTITY</span>
            <h1>My GIVEAWAY ID</h1>
            <p>
              Your unique identification number on the GIVEAWAY platform.
              Share it when someone wants to send you a giveaway.
            </p>
          </div>
        </header>

        {loading ? (
          <section className="my-gid-state">
            <div className="my-gid-spinner" />
            <p>Loading your account ID...</p>
          </section>
        ) : error ? (
          <section className="my-gid-state my-gid-error">
            <div className="my-gid-state-icon">!</div>
            <h2>GIVEAWAY ID unavailable</h2>
            <p>{error}</p>
            <button onClick={loadProfile}>Try again</button>
          </section>
        ) : (
          <>
            <section className="my-gid-card">
              <div className="my-gid-card-top">
                <div className="my-gid-brand">
                  <span className="my-gid-brand-icon">G</span>
                  <span>GIVEAWAY</span>
                </div>
                <span className="my-gid-account-label">MEMBER ID</span>
              </div>

              <div className="my-gid-card-content">
                <span className="my-gid-small-label">YOUR UNIQUE GIVEAWAY ID</span>
                <div className="my-gid-number">{profile.giveaway_id}</div>
                <p>
                  This ID identifies your account when someone selects you
                  as a giveaway recipient.
                </p>
              </div>

              <div className="my-gid-card-bottom">
                <div>
                  <span>ACCOUNT HOLDER</span>
                  <strong>{profile.full_name || profile.username || "GIVEAWAY Member"}</strong>
                </div>
                <div className="my-gid-verified-label">
                  <span className="my-gid-check">✓</span>
                  PLATFORM ID
                </div>
              </div>
            </section>

            <div className="my-gid-actions">
              <button className="my-gid-copy" onClick={copyID}>
                <span>▣</span> Copy GIVEAWAY ID
              </button>
              <button className="my-gid-share" onClick={shareID}>
                <span>↗</span> Share ID
              </button>
            </div>

            {message && (
              <div className="my-gid-message" role="status">
                {message}
              </div>
            )}

            <section className="my-gid-profile">
              <h2>Account information</h2>
              <div className="my-gid-info-row">
                <span>Full name</span>
                <strong>{profile.full_name || "Not provided"}</strong>
              </div>
              <div className="my-gid-info-row">
                <span>Username</span>
                <strong>
                  {profile.username ? `@${profile.username}` : "Not provided"}
                </strong>
              </div>
              <div className="my-gid-info-row">
                <span>GIVEAWAY ID</span>
                <strong>{profile.giveaway_id}</strong>
              </div>
              <div className="my-gid-info-row">
                <span>Member since</span>
                <strong>
                  {profile.created_at
                    ? new Date(profile.created_at).toLocaleDateString()
                    : "Not available"}
                </strong>
              </div>
            </section>

            <section className="my-gid-how">
              <h2>How to use your GIVEAWAY ID</h2>
              <div className="my-gid-step">
                <span>01</span>
                <div>
                  <strong>Share your ID</strong>
                  <p>Send your ID to the person or organisation giving.</p>
                </div>
              </div>
              <div className="my-gid-step">
                <span>02</span>
                <div>
                  <strong>They select your ID</strong>
                  <p>
                    The giver enters your ID when selecting recipients.
                  </p>
                </div>
              </div>
              <div className="my-gid-step">
                <span>03</span>
                <div>
                  <strong>Track your allocation</strong>
                  <p>
                    If an allocation is created for you, check My Allocations
                    for its progress.
                  </p>
                </div>
              </div>
            </section>

            <div className="my-gid-security">
              <strong>Keep your account secure</strong>
              <p>
                Your GIVEAWAY ID is designed to identify your account. It is
                not your password, payment PIN or verification code. Never
                share your login credentials with anyone.
              </p>
            </div>
          </>
        )}

        <footer className="my-gid-footer">
          <a href="/help-support">Need help? Contact Support</a>
        </footer>
      </div>
    </main>
  );
}
