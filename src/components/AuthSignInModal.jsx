import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Mail, Sparkles, User, X } from "lucide-react";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";

const SESSION_POPUP_KEY = "btouch-signin-prompt-shown";
export const USER_PROFILE_KEY = "btouch-user-profile";
export const USER_ENQUIRIES_KEY = "btouch-user-enquiries";

export function saveLocalEnquiry(entry) {
  if (typeof window === "undefined") return;
  try {
    const existing = JSON.parse(localStorage.getItem(USER_ENQUIRIES_KEY) || "[]");
    const updated = [
      {
        id: `BT-${Date.now().toString().slice(-5)}`,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        ...entry,
      },
      ...existing,
    ];
    localStorage.setItem(USER_ENQUIRIES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("btouch-profile-updated"));
  } catch {
    // ignore storage quota issues
  }
}

export default function AuthSignInModal({
  user,
  onSignIn,
  onSignOut,
  profileOpen,
  onCloseProfile,
}) {
  const [showTimedPopup, setShowTimedPopup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    if (user) return;
    if (sessionStorage.getItem(SESSION_POPUP_KEY) === "true") return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(SESSION_POPUP_KEY, "true");
      setShowTimedPopup(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [user]);

  useEffect(() => {
    const loadEnquiries = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(USER_ENQUIRIES_KEY) || "[]");
        setEnquiries(Array.isArray(saved) ? saved : []);
      } catch {
        setEnquiries([]);
      }
    };

    loadEnquiries();
    window.addEventListener("btouch-profile-updated", loadEnquiries);
    return () => window.removeEventListener("btouch-profile-updated", loadEnquiries);
  }, [profileOpen]);

  const handleDismissTimed = () => {
    sessionStorage.setItem(SESSION_POPUP_KEY, "true");
    setShowTimedPopup(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubmitting(true);
    const cleanProfile = {
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
      signedInAt: new Date().toISOString(),
    };

    await submitToGoogleSheets("Signed In Users", {
      Name: cleanProfile.name,
      Email: cleanProfile.email,
      Source: "15s Website Sign-In",
    });

    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(cleanProfile));
    onSignIn(cleanProfile);
    setSubmitting(false);
    setShowTimedPopup(false);
  };

  const userEnquiries = user
    ? enquiries.filter(
        (item) => !item.email || item.email.toLowerCase() === user.email.toLowerCase()
      )
    : enquiries;

  return (
    <>
      {/* 15-Second Session Email Sign-In Modal */}
      {showTimedPopup && !user && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={handleDismissTimed}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-purple-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-800/70 dark:bg-[#0D0B14]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleDismissTimed}
              aria-label="Close sign in popup"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 text-slate-600 transition hover:border-purple-500 dark:border-purple-800/70 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800 dark:bg-[#581C87]/70 dark:text-purple-100">
              <Sparkles className="h-3.5 w-3.5" />
              BTOUCH QUICK ACCESS
            </span>

            <h3
              className="mt-4 text-2xl font-extrabold text-slate-950 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Sign in with Email
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Auto-fill product and service enquiries and view your submitted enquiry history on
              this device—no password required.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                  Your Name *
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/40 py-2.5 pr-4 pl-10 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                  Email Address *
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/40 py-2.5 pr-4 pl-10 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-2xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:opacity-60 dark:bg-[#7E22CE] dark:hover:bg-[#9333EA]"
              >
                {submitting ? "Signing in..." : "Continue with Email"}
              </button>

              <button
                type="button"
                onClick={handleDismissTimed}
                className="w-full text-center text-xs font-semibold text-slate-500 transition hover:text-purple-700 dark:text-slate-400 dark:hover:text-purple-300"
              >
                Skip for now & continue browsing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Profile & "My Enquiries" Modal (Opened from Navbar Profile Pill) */}
      {profileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={onCloseProfile}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-purple-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-800/70 dark:bg-[#0D0B14]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onCloseProfile}
              aria-label="Close profile modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 text-slate-600 transition hover:border-purple-500 dark:border-purple-800/70 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            {user ? (
              <div>
                <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-400">
                  BTOUCH MEMBER PROFILE
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-950 dark:text-white">
                  {user.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>

                <div className="mt-6 border-t border-purple-100 pt-5 dark:border-purple-900/40">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-purple-400">
                      My Submitted Enquiries ({userEnquiries.length})
                    </h4>
                  </div>

                  {userEnquiries.length === 0 ? (
                    <p className="mt-3 rounded-2xl border border-purple-200/70 bg-purple-50/40 p-4 text-sm text-slate-600 dark:border-purple-900/40 dark:bg-[#140F24] dark:text-slate-400">
                      No enquiries submitted yet on this device. Any product or service enquiry you
                      send will appear here automatically.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-3">
                      {userEnquiries.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-purple-200/80 bg-purple-50/40 p-4 dark:border-purple-900/50 dark:bg-[#140F24]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-purple-700 dark:text-purple-300">
                              {item.id} • {item.category || "Enquiry"}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <Clock className="h-3 w-3" />
                              {item.date}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                            {item.itemTitle}
                          </p>
                          {item.variant && item.variant !== "N/A" && (
                            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                              Option: {item.variant}
                            </p>
                          )}
                          <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Recorded in BTouch Sheet
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem(USER_PROFILE_KEY);
                    onSignOut();
                    onCloseProfile();
                  }}
                  className="mt-6 w-full rounded-2xl border border-purple-300 px-4 py-2.5 text-xs font-semibold text-purple-800 transition hover:bg-purple-50 dark:border-purple-800 dark:text-purple-200 dark:hover:bg-purple-950/50"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">
                  Sign in with Email
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Save your name and email to auto-fill forms and track your enquiries on this
                  browser.
                </p>
                <form
                  onSubmit={(e) => {
                    handleSubmit(e);
                    onCloseProfile();
                  }}
                  className="mt-4 space-y-4"
                >
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-2xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white dark:bg-[#7E22CE]"
                  >
                    {submitting ? "Signing in..." : "Save & Sign In"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}