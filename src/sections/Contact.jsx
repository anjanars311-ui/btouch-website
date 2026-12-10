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

  const phoneNumbers = [
    "+91 78922 49025",
    "+91 88703 23526",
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
      className="border-t border-purple-300/25 bg-transparent py-14 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact & Hours */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-300">
              Contact Us
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Get in Touch With BTouch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base dark:text-purple-100/90">
              Have a question about our products, services, or collaborations? Reach out directly
              or send us a message.
            </p>

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="liquid-mirror flex items-center gap-3.5 rounded-2xl p-3.5 transition hover:-translate-y-0.5 sm:gap-4 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100/90 text-purple-700 sm:h-11 sm:w-11 dark:bg-purple-950/80 dark:text-purple-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Email
                  </div>
                  <div className="text-sm font-bold text-slate-950 dark:text-white">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>

              <div className="liquid-mirror flex items-start gap-3.5 rounded-2xl p-3.5 transition hover:-translate-y-0.5 sm:gap-4 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100/90 text-purple-700 sm:h-11 sm:w-11 dark:bg-purple-950/80 dark:text-purple-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Phone
                  </div>
                  <div className="mt-1 flex flex-col gap-1">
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

              <div className="liquid-mirror flex items-center gap-3.5 rounded-2xl p-3.5 sm:gap-4 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100/90 text-purple-700 sm:h-11 sm:w-11 dark:bg-purple-950/80 dark:text-purple-300">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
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
            <div className="liquid-mirror rounded-2xl p-4 sm:rounded-3xl sm:p-10">
              <h3
                className="text-lg font-extrabold text-slate-950 sm:text-xl dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Send Message
              </h3>

              {submitted ? (
                <div className="py-8 text-center sm:py-12">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                    Message Sent
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-700 dark:text-slate-300">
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
                <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 sm:mt-6 sm:space-y-5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Enter full name"
                        className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-2 sm:px-4 sm:py-3 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-2 sm:px-4 sm:py-3 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-2 sm:px-4 sm:py-3 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold tracking-wider text-slate-800 uppercase sm:text-xs dark:text-slate-200">
                      Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-3.5 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 sm:mt-2 sm:rows-4 sm:px-4 sm:py-3 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-700/20 transition hover:bg-purple-600 sm:w-auto sm:rounded-2xl sm:py-3.5 dark:bg-purple-500 dark:text-slate-950"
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