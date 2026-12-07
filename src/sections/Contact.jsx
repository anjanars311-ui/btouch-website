import { useState } from "react";
import { Mail, Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Put your two exact numbers here in order
  const phoneNumbers = [
    "+91 78922 49025",
    "+91 88703 23526", // <-- Replace this with your second number
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitToGoogleSheets("General Messages", {
      Name: formState.name,
      Email: formState.email,
      Phone: formState.phone,
      Message: formState.message,
    });
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-purple-200/70 bg-purple-50/40 py-20 sm:py-28 dark:border-purple-900/40 dark:bg-[#09070F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact & Hours */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-400">
              Contact Us
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Get in Touch With BTouch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Have a question about our products, services, or collaborations? Reach out directly
              or send us a message.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 rounded-2xl border border-purple-200/80 bg-white p-4 transition hover:border-purple-500 dark:border-purple-900/50 dark:bg-[#0D0B14]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  <div className="text-sm font-bold text-slate-950 dark:text-white">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-purple-200/80 bg-white p-4 transition hover:border-purple-500 dark:border-purple-900/50 dark:bg-[#0D0B14]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Phone
                  </div>
                  <div className="mt-1 flex flex-col gap-1.5">
                    {phoneNumbers.map((num, index) => (
                      <a
                        key={index}
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="text-sm font-bold text-slate-950 transition hover:text-purple-700 dark:text-white dark:hover:text-purple-300"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-purple-200/80 bg-white p-4 dark:border-purple-900/50 dark:bg-[#0D0B14]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Hours
                  </div>
                  <div className="text-sm font-bold text-slate-950 dark:text-white">
                    {siteConfig.contact.hours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Send Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-sm sm:p-10 dark:border-purple-900/50 dark:bg-[#0D0B14]">
              <h3
                className="text-xl font-extrabold text-slate-950 dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Send Message
              </h3>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                    Message Sent
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                    Thank you, {formState.name}. We will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="mt-6 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-semibold text-white dark:bg-purple-500 dark:text-slate-950"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Enter full name"
                        className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-700/20 transition hover:bg-purple-600 sm:w-auto dark:bg-purple-500 dark:text-slate-950"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}