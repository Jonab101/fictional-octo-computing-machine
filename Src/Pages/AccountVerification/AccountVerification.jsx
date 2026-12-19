
import React, { useCallback, useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./AccountVerification.css";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const DOCUMENT_TYPES = [
  { value: "national_id", label: "National identity card" },
  { value: "passport", label: "International passport" },
  { value: "drivers_license", label: "Driver's licence" },
  { value: "voters_card", label: "Voter's card" },
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

const STATUS_TEXT = {
  not_submitted: "Not submitted",
  pending: "Under review",
  reviewing: "Being reviewed",
  verified: "Verified",
  rejected: "Action required",
};

function validateFile(file, label) {
  if (!file) return null;

  if (!ALLOWED_TYPES.includes(file.type)) {
    return `${label}: upload a JPG, PNG or PDF file.`;
  }

  if (file.size > MAX_FILE_SIZE) {
    return `${label}: file must be 5 MB or smaller.`;
  }

  return null;
}

function safeFileExtension(file) {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "application/pdf": "pdf",
  };

  return extensions[file.type];
}

export default function AccountVerification() {
  const [user, setUser] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [documentType, setDocumentType] = useState("national_id");
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);
  const [selfieFile, setSelfieFile] = useState(null);
  const [consent, setConsent] = useState(false);

  const loadVerification = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user: currentUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!currentUser) {
        setUser(null);
        setSubmission(null);
        setError("Please log in to access account verification.");
        return;
      }

      setUser(currentUser);

      const { data, error: queryError } = await supabase
        .from("kyc_submissions")
        .select(
          "id, full_name, country, document_type, status, reviewer_note, submitted_at, reviewed_at"
        )
        .eq("user_id", currentUser.id)
        .order("submitted_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (queryError) throw queryError;

      setSubmission(data || null);

      if (data) {
        setFullName(data.full_name || "");
        setCountry(data.country || "Nigeria");
        setDocumentType(data.document_type || "national_id");
      }
    } catch (err) {
      console.error("KYC loading error:", err);
      setError(err.message || "Unable to load verification information.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVerification();
  }, [loadVerification]);

  const uploadDocument = async (file, userId, label) => {
    if (!file) return null;

    const extension = safeFileExtension(file);
    const filePath =
      `${userId}/${crypto.randomUUID()}-${label}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("kyc-private")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    return filePath;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!user) {
      setError("Please log in before submitting your documents.");
      return;
    }

    if (submission?.status === "verified") {
      setError("Your account is already verified.");
      return;
    }

    if (submission?.status === "pending" || submission?.status === "reviewing") {
      setError("Your existing verification application is still under review.");
      return;
    }

    if (!fullName.trim()) {
      setError("Enter your full legal name.");
      return;
    }

    if (!country.trim()) {
      setError("Select your country.");
      return;
    }

    if (!frontFile) {
      setError("Upload the front of your identity document.");
      return;
    }

    if (!consent) {
      setError("Please confirm the document and privacy declaration.");
      return;
    }

    const fileError =
      validateFile(frontFile, "Front document") ||
      validateFile(backFile, "Back document") ||
      validateFile(selfieFile, "Selfie");

    if (fileError) {
      setError(fileError);
      return;
    }

    setSubmitting(true);

    const uploadedPaths = [];

    try {
      const frontPath = await uploadDocument(
        frontFile,
        user.id,
        "front"
      );
      uploadedPaths.push(frontPath);

      const backPath = backFile
        ? await uploadDocument(backFile, user.id, "back")
        : null;

      if (backPath) uploadedPaths.push(backPath);

      const selfiePath = selfieFile
        ? await uploadDocument(selfieFile, user.id, "selfie")
        : null;

      if (selfiePath) uploadedPaths.push(selfiePath);

      const { data, error: insertError } = await supabase
        .from("kyc_submissions")
        .insert({
          user_id: user.id,
          full_name: fullName.trim(),
          country: country.trim(),
          document_type: documentType,
          front_document_path: frontPath,
          back_document_path: backPath,
          selfie_path: selfiePath,
        })
        .select(
          "id, full_name, country, document_type, status, reviewer_note, submitted_at, reviewed_at"
        )
        .single();

      if (insertError) throw insertError;

      setSubmission(data);
      setFrontFile(null);
      setBackFile(null);
      setSelfieFile(null);
      setConsent(false);
      setNotice("Your verification documents have been submitted successfully.");
    } catch (err) {
      console.error("KYC submission error:", err);

      // Remove files uploaded during an unsuccessful submission.
      if (uploadedPaths.length) {
        await supabase.storage
          .from("kyc-private")
          .remove(uploadedPaths);
      }

      setError(
        err.message ||
          "Your documents could not be submitted. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const currentStatus = submission?.status || "not_submitted";
  const canSubmit =
    !submission ||
    ["rejected"].includes(submission.status);

  return (
    <main className="kyc-page">
      <div className="kyc-container">
        <header className="kyc-header">
          <span className="kyc-eyebrow">ACCOUNT SECURITY</span>
          <h1>Account Verification</h1>
          <p>
            Verify your identity to help protect your account and support
            secure giveaway distributions.
          </p>
        </header>

        {loading ? (
          <section className="kyc-state">
            <div className="kyc-spinner" />
            <p>Loading your verification status...</p>
          </section>
        ) : error && !user ? (
          <section className="kyc-state kyc-error">
            <h2>Login required</h2>
            <p>{error}</p>
            <a href="/login">Go to login</a>
          </section>
        ) : (
          <>
            <section className="kyc-status-card">
              <div className="kyc-status-icon">✓</div>
              <div className="kyc-status-copy">
                <span>YOUR VERIFICATION STATUS</span>
                <strong className={`kyc-status kyc-status-${currentStatus}`}>
                  {STATUS_TEXT[currentStatus] || currentStatus}
                </strong>
                <p>
                  {currentStatus === "verified"
                    ? "Your identity verification has been approved."
                    : currentStatus === "pending" ||
                        currentStatus === "reviewing"
                      ? "Your documents have been received. Please wait for the review process."
                      : currentStatus === "rejected"
                        ? "Your previous submission requires attention. Review the note below before submitting again."
                        : "You have not submitted your identity documents yet."}
                </p>
              </div>
            </section>

            {submission?.reviewer_note && (
              <section className="kyc-review-note">
                <strong>Reviewer's message</strong>
                <p>{submission.reviewer_note}</p>
              </section>
            )}

            {error && (
              <div className="kyc-alert kyc-alert-error" role="alert">
                {error}
              </div>
            )}

            {notice && (
              <div className="kyc-alert kyc-alert-success" role="status">
                {notice}
              </div>
            )}

            {submission?.status === "verified" ? (
              <section className="kyc-complete">
                <div className="kyc-complete-icon">✓</div>
                <h2>Identity verified</h2>
                <p>
                  Your account verification has been approved. Keep your
                  account information secure.
                </p>
                <div className="kyc-complete-details">
                  <span>Verified name</span>
                  <strong>{submission.full_name}</strong>
                  <span>Country</span>
                  <strong>{submission.country}</strong>
                  <span>Review date</span>
                  <strong>
                    {submission.reviewed_at
                      ? new Date(submission.reviewed_at).toLocaleDateString()
                      : "Not available"}
                  </strong>
                </div>
              </section>
            ) : submission?.status === "pending" ||
              submission?.status === "reviewing" ? (
              <section className="kyc-waiting">
                <h2>Documents submitted</h2>
                <p>
                  Your application is in the review queue. You do not need
                  to submit another application while this one is being
                  reviewed.
                </p>
                <p>
                  Submitted: {new Date(submission.submitted_at).toLocaleString()}
                </p>
              </section>
            ) : (
              <form className="kyc-form" onSubmit={handleSubmit}>
                <div className="kyc-form-heading">
                  <h2>{submission?.status === "rejected" ? "Resubmit verification" : "Identity information"}</h2>
                  <p>
                    Enter your details as they appear on your identity
                    document.
                  </p>
                </div>

                <label>
                  Full legal name
                  <input
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Enter your name as shown on your ID"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  Country of document issuance
                  <select
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    required
                  >
                    <option value="Nigeria">Nigeria</option>
                    <option value="Ghana">Ghana</option>
                    <option value="Kenya">Kenya</option>
                    <option value="South Africa">South Africa</option>
                    <option value="Indonesia">Indonesia</option>
                    <option value="Malaysia">Malaysia</option>
                    <option value="Philippines">Philippines</option>
                    <option value="India">India</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label>
                  Identity document type
                  <select
                    value={documentType}
                    onChange={(event) => setDocumentType(event.target.value)}
                    required
                  >
                    {DOCUMENT_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="kyc-upload-heading">
                  <h3>Upload identity documents</h3>
                  <p>
                    Accepted formats: JPG, PNG or PDF. Maximum file size:
                    5 MB per file.
                  </p>
                </div>

                <label className="kyc-file-field">
                  <span>Front of identity document <b>*</b></span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                    onChange={(event) =>
                      setFrontFile(event.target.files?.[0] || null)
                    }
                    required
                  />
                  <small>{frontFile?.name || "Choose front document"}</small>
                </label>

                <label className="kyc-file-field">
                  <span>Back of identity document</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                    onChange={(event) =>
                      setBackFile(event.target.files?.[0] || null)
                    }
                  />
                  <small>{backFile?.name || "Optional, if your document has a back side"}</small>
                </label>

                <label className="kyc-file-field">
                  <span>Selfie for identity matching</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                    onChange={(event) =>
                      setSelfieFile(event.target.files?.[0] || null)
                    }
                  />
                  <small>{selfieFile?.name || "Optional; provide only if requested"}</small>
                </label>

                <div className="kyc-privacy-note">
                  <strong>How we handle your documents</strong>
                  <p>
                    Your documents are stored in private storage and should
                    only be accessible to you and authorised verification
                    personnel. Do not upload passwords, bank card details or
                    payment PINs.
                  </p>
                </div>

                <label className="kyc-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                  />
                  <span>
                    I confirm that the information and documents I submit
                    are accurate and belong to me. I consent to their
                    processing for identity verification in accordance
                    with the platform's privacy policy.
                  </span>
                </label>

                <button
                  type="submit"
                  className="kyc-submit"
                  disabled={submitting || !canSubmit}
                >
                  {submitting
                    ? "Submitting securely..."
                    : "Submit for verification"}
                </button>

                <p className="kyc-form-footnote">
                  Submission does not mean automatic approval. Your
                  verification status will change after an authorised review.
                </p>
              </form>
            )}
          </>
        )}

        <footer className="kyc-footer">
          <a href="/privacy">Privacy Policy</a>
          <a href="/help-support">Help & Support</a>
        </footer>
      </div>
    </main>
  );
}
