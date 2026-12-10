import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AuthSplit } from "../components/AuthSplit";
import { useAuth } from "../auth/useAuth";
import { approveMdtmsSignIn, checkMdtmsClient } from "../lib/api/mdtms";

/**
 * "Continue to MDTMS": a signed-in Safe Zone Patrol user approves signing in to the
 * Multi-Driver Transport Management System. MDTMS receives only the user's name,
 * email and phone; the SZP password is never shared.
 */
export function ConnectMdtmsPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, token, loading: authLoading } = useAuth();
  const clientId = searchParams.get("client_id") ?? "";
  const redirectUri = searchParams.get("redirect_uri") ?? "";
  const state = searchParams.get("state") ?? "";

  const incomplete = !clientId || !redirectUri || !state;
  const [checking, setChecking] = useState(!incomplete);
  const [clientError, setClientError] = useState("");
  const requestError = incomplete
    ? "This sign-in link is incomplete. Go back to MDTMS and choose Continue with Safe Zone Patrol again."
    : clientError;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const signedIn = Boolean(token && user);

  useEffect(() => {
    if (incomplete) return;
    let cancelled = false;
    checkMdtmsClient(clientId, redirectUri).then((result) => {
      if (cancelled) return;
      if (result.error || !result.data?.valid) {
        setClientError(result.error || "This MDTMS sign-in request is not recognised.");
      }
      setChecking(false);
    });
    return () => {
      cancelled = true;
    };
  }, [incomplete, clientId, redirectUri]);

  useEffect(() => {
    if (authLoading || signedIn || checking || requestError) return;
    const next = `${location.pathname}${location.search}`;
    navigate(`/login?next=${encodeURIComponent(next)}`, { replace: true });
  }, [authLoading, signedIn, checking, requestError, location.pathname, location.search, navigate]);

  async function handleApprove() {
    setSubmitting(true);
    setError("");
    const result = await approveMdtmsSignIn(clientId, redirectUri, state);
    if (result.error || !result.data?.redirect_url) {
      setError(result.error || "Could not approve the sign-in. Please try again.");
      setSubmitting(false);
      return;
    }
    window.location.assign(result.data.redirect_url);
  }

  function handleCancel() {
    try {
      const back = new URL(redirectUri);
      back.searchParams.set("error", "access_denied");
      back.searchParams.set("state", state);
      window.location.assign(back.toString());
    } catch {
      navigate("/account");
    }
  }

  const name =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim() ||
    (typeof user?.email === "string" ? user.email : "");

  return (
    <AuthSplit
      visualTitle="One account for Safe Zone Patrol and MDTMS"
      visualLead="Use your Safe Zone Patrol account to take part in the Multi-Driver Transport network as a driver, seller, buyer or Pit-Stop storage provider."
    >
      <p className="eyebrow">Multi-Driver Transport</p>
      <h1 className="auth-split__title">Continue to MDTMS</h1>

      {checking || authLoading || (!signedIn && !requestError) ? (
        <p className="auth-split__lead">Checking the sign-in request…</p>
      ) : requestError ? (
        <>
          <p className="auth-split__lead">{requestError}</p>
          <p className="mdtms-consent__back">
            <Link to="/account">Back to my account</Link>
          </p>
        </>
      ) : (
        <>
          <p className="auth-split__lead">
            Signed in as <strong>{name}</strong>. MDTMS is asking to use your Safe Zone Patrol account.
          </p>
          <div className="mdtms-consent">
            <p className="mdtms-consent__title">MDTMS will receive</p>
            <ul className="mdtms-consent__list">
              <li>Your name, email address and phone number</li>
              <li>Your Safe Zone Patrol account number, to recognise you next time</li>
            </ul>
            <p className="mdtms-consent__title">MDTMS will be able to</p>
            <ul className="mdtms-consent__list">
              <li>Post the products you publish in MDTMS as SERVICE messages from your account, when you choose to broadcast them</li>
            </ul>
            <p className="mdtms-consent__note">Your Safe Zone Patrol password is never shared with MDTMS.</p>
          </div>
          {error ? (
            <p className="auth-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="mdtms-consent__actions">
            <button className="btn btn--primary" type="button" onClick={handleApprove} disabled={submitting}>
              {submitting ? "Continuing…" : "Continue to MDTMS"}
            </button>
            <button className="btn btn--outline" type="button" onClick={handleCancel} disabled={submitting}>
              Cancel
            </button>
          </div>
        </>
      )}
    </AuthSplit>
  );
}
