import { useEffect, useState } from "react";
import { Briefcase, CheckCircle2, Send } from "lucide-react";
import { careerRoles } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";
import { saveLocalEnquiry } from "../components/AuthSignInModal";

export default function Careers({ user }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    role: careerRoles[0],
    portfolio: "",
    message: "",
  });

  useEffect(() => {
    if (user) {
      setFormState((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    await submitToGoogleSheets("Career in BTouch", {
      Name: formState.name,
      Email: formState.email,
      Phone: formState.phone,
      Role: formState.role,
      Portfolio: formState.portfolio,
      Message: formState.message,
    });

    saveLocalEnquiry({
      category: "Career Application",
      itemTitle: formState.role,
      variant: "N/A",
      email: formState.email,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="careers"
      className="border-t border-purple-300/25 bg-transparent py-14 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="liquid-mirror inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold tracking-wider text-purple-800 uppercase dark:text-purple-200">
            <Briefcase className="h-3.5 w-3.5" />
            CAREER AT BTOUCH
          </span>
          <h2
            className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Build the Future of Bionics & Robotics With Us
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-700 sm:mt-3 sm:text-base dark:text-purple-100/90">
            Apply for engineering, robotics, CAD, embedded systems, full stack development, and
            digital marketing roles at BTouch.
          </p>
        </div>

        <div className="liquid-mirror mt-7 rounded-2xl p-4 sm:mt-10 sm:rounded-3xl sm:p-8">
          {submitted ? (
            <div className="py-8 text-center sm:py-10">
              <CheckCircle2 className="mx-auto h-11 w-11 text-purple-700 dark:text-purple-300" />
              <h3 className="mt-3 text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white">
                Application Submitted
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                Thank you for applying for the{" "}
                <span className="font-semibold text-slate-950 dark:text-white">
                  {formState.role}
                </span>{" "}
                role at BTouch.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#7E22CE]"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                    Role *
                  </label>
                  <select
                    required
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  >
                    {careerRoles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                  Resume / GitHub / Portfolio Link
                </label>
                <input
                  type="url"
                  value={formState.portfolio}
                  onChange={(e) => setFormState({ ...formState, portfolio: e.target.value })}
                  placeholder="https://drive.google.com/... or https://github.com/..."
                  className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                  Skills & Experience Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-1.5 sm:rows-3 sm:px-4 sm:py-2.5 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-700/25 transition hover:bg-purple-600 disabled:opacity-60 sm:rounded-2xl sm:px-6 sm:py-3.5 dark:bg-[#7E22CE]"
              >
                {submitting ? "Submitting Application..." : "Apply Now"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}