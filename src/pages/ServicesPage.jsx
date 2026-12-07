import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Send,
  Code2,
  Box,
  Cpu,
  Layers,
  GraduationCap,
  Printer,
  Tag,
} from "lucide-react";
import { servicesList } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";
import { saveLocalEnquiry } from "../components/AuthSignInModal";

const serviceIcons = {
  software: Code2,
  cad: Box,
  "pcb-designing": Cpu,
  "3d-printing": Printer,
  "product-development": Layers,
  "college-projects": GraduationCap,
};

export default function ServicesPage({ onBack, user }) {
  const [selectedServiceId, setSelectedServiceId] = useState(servicesList[0].id);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    selectedService: servicesList[0].name,
    projectDetails: "",
  });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user]);

  const activeService =
    servicesList.find((s) => s.id === selectedServiceId) || servicesList[0];

  const handleSelectService = (service) => {
    setSelectedServiceId(service.id);
    setForm((prev) => ({ ...prev, selectedService: service.name }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await submitToGoogleSheets("Service Enquiry", {
      Name: form.name,
      Email: form.email,
      Phone: form.phone,
      ServiceRequested: form.selectedService,
      Requirements: form.projectDetails,
    });

    saveLocalEnquiry({
      category: "Engineering Service",
      itemTitle: form.selectedService,
      variant: "N/A",
      email: form.email,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold text-purple-800 transition hover:border-purple-500 dark:border-purple-800/70 dark:bg-[#0D0B14] dark:text-purple-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-400">
            Engineering & Prototyping Services
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our Specialized Services
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Select any service division below to see what we deliver, or submit a service enquiry
            directly to our engineering team.
          </p>
        </div>

        {/* 6 Service Division Selector Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {servicesList.map((service) => {
            const Icon = serviceIcons[service.id] || Cpu;
            const active = service.id === selectedServiceId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelectService(service)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-purple-600 bg-purple-50 shadow-sm dark:border-purple-400 dark:bg-purple-950/40"
                    : "border-purple-200/70 bg-white hover:border-purple-400 dark:border-purple-900/40 dark:bg-[#0D0B14]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    active
                      ? "bg-purple-700 text-white dark:bg-purple-500 dark:text-slate-950"
                      : "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-3 block text-sm font-bold text-slate-950 dark:text-white">
                  {service.name}
                </span>
              </button>
            );
          })}
        </div>
        

        {/* Active Service Showcase + Common Service Enquiry Form */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Selected Service Showcase */}
          <div className="flex flex-col justify-between rounded-3xl border border-purple-200/80 bg-white p-8 shadow-sm lg:col-span-6 dark:border-purple-900/50 dark:bg-[#0D0B14]">
            <div>
              <span className="inline-block rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-800 uppercase dark:bg-purple-950/70 dark:text-purple-300">
                {activeService.seoTitle || "Service Division"}
              </span>

              <h2
                className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {activeService.name}
              </h2>

              <p className="mt-2 text-sm font-semibold text-purple-700 dark:text-purple-300">
                {activeService.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {activeService.description}
              </p>

              <div className="mt-6 border-t border-purple-100 pt-5 dark:border-purple-900/40">
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  What We Provide
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {activeService.priceCallout && (
                <div className="flex items-center gap-2 rounded-2xl border border-purple-300/80 bg-purple-100/70 px-4 py-3 text-sm font-extrabold text-purple-950 dark:border-purple-700/70 dark:bg-purple-950/60 dark:text-purple-100">
                  <Tag className="h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300" />
                  <span>{activeService.priceCallout}</span>
                </div>
              )}

              <div className="rounded-2xl bg-purple-50/80 p-4 text-xs text-purple-900 dark:bg-purple-950/30 dark:text-purple-200">
                Need multiple services combined (for example, CAD + PCB Designing + 3D Printing)?
                Mention all required stages in the enquiry form.
              </div>
            </div>
          </div>

          {/* Right: Common Service Enquiry Form (Saves to "Service Enquiry" Sheet) */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-8 shadow-sm lg:col-span-6 dark:border-purple-900/50 dark:bg-[#0D0B14]">
            <h3
              className="text-xl font-extrabold text-slate-950 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Service Enquiry
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Select the service you need and share your project requirements.
            </p>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-extrabold text-slate-950 dark:text-white">
                  Service Enquiry Recorded
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                  Thank you, <span className="font-semibold">{form.name}</span>. Your enquiry for{" "}
                  <span className="font-semibold">{form.selectedService}</span> has been saved.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm((prev) => ({
                      ...prev,
                      name: user?.name || "",
                      email: user?.email || "",
                      phone: "",
                      projectDetails: "",
                    }));
                  }}
                  className="mt-6 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-semibold text-white dark:bg-purple-500 dark:text-slate-950"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Select Service *
                  </label>
                  <select
                    value={form.selectedService}
                    onChange={(e) => {
                      const val = e.target.value;
                      const matched = servicesList.find((s) => s.name === val);
                      if (matched) setSelectedServiceId(matched.id);
                      setForm({ ...form, selectedService: val });
                    }}
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  >
                    {servicesList.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Project / Service Specifications *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.projectDetails}
                    onChange={(e) => setForm({ ...form, projectDetails: e.target.value })}
                    placeholder="Describe dimensions, timeline, features, or technical requirements..."
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-purple-700/20 transition hover:bg-purple-600 disabled:opacity-60 dark:bg-purple-500 dark:text-slate-950"
                >
                  {submitting ? "Saving..." : "Submit Service Enquiry"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}