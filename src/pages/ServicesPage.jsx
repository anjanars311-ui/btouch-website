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
  Bot,
  TrendingUp,
  Sparkles,
  Calendar,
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
  academics: GraduationCap,
  "ai-agents": Bot,
  marketing: TrendingUp,
};

export default function ServicesPage({ onBack, user }) {
  const [selectedServiceId, setSelectedServiceId] = useState(servicesList[0].id);
  const [imageErrors, setImageErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    selectedService: servicesList[0].name,
    projectDescription: "",
    deadlineDate: "",
    deadlineFlexibility: "",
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
  const ActiveIcon = serviceIcons[activeService.id] || Cpu;

  const handleSelectService = (service) => {
    setSelectedServiceId(service.id);
    setForm((prev) => ({ ...prev, selectedService: service.name }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const deadlineSummary = [
      form.deadlineDate ? `Date: ${form.deadlineDate}` : "",
      form.deadlineFlexibility ? `Period/Flexibility: ${form.deadlineFlexibility}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const combinedRequirements = `Project Description: ${form.projectDescription}${
      deadlineSummary ? ` | Project Completion Deadline: ${deadlineSummary}` : ""
    }`;

    await submitToGoogleSheets("Service Enquiry", {
      Name: form.name,
      Email: form.email,
      Phone: form.phone,
      ServiceRequested: form.selectedService,
      ProjectDescription: form.projectDescription,
      DeadlineDate: form.deadlineDate || "Not specified",
      DeadlineFlexibility: form.deadlineFlexibility || "Standard",
      Requirements: combinedRequirements,
    });

    saveLocalEnquiry({
      category: "Service",
      itemTitle: form.selectedService,
      variant: deadlineSummary || "Standard Timeline",
      email: form.email,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-10 sm:py-16">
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
            Engineering, AI & Digital Solutions
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our Services
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Select a service division below to review capabilities and submit your project
            requirements.
          </p>
        </div>

        {/* 8 Service Division Selector Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {servicesList.map((service) => {
            const Icon = serviceIcons[service.id] || Cpu;
            const active = service.id === selectedServiceId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelectService(service)}
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition sm:p-4 ${
                  active
                    ? "border-purple-600 bg-purple-50 shadow-sm dark:border-purple-400 dark:bg-purple-950/40"
                    : "border-purple-200/70 bg-white hover:border-purple-400 dark:border-purple-900/40 dark:bg-[#0D0B14]"
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${
                    active
                      ? "bg-purple-700 text-white dark:bg-purple-500 dark:text-slate-950"
                      : "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="mt-2.5 block text-xs font-bold leading-snug text-slate-950 sm:text-sm dark:text-white">
                  {service.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Showcase + Service Enquiry Form */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Selected Service Showcase with Photo */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-200/80 bg-white shadow-sm lg:col-span-6 dark:border-purple-900/50 dark:bg-[#0D0B14]">
            <div>
              {/* Service Visual Banner */}
              <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-slate-100 sm:h-56 dark:from-[#1B1230] dark:via-[#120C22] dark:to-[#090710]">
                {activeService.imageUrl && !imageErrors[activeService.id] ? (
                  <img
                    src={activeService.imageUrl}
                    alt={activeService.name}
                    onError={() =>
                      setImageErrors((prev) => ({ ...prev, [activeService.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-purple-700/70 dark:text-purple-300/70">
                    <ActiveIcon className="h-12 w-12" />
                    <span className="text-xs font-bold tracking-wider uppercase">
                      {activeService.name}
                    </span>
                  </div>
                )}
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-900 uppercase shadow-xs backdrop-blur-xs dark:bg-[#0D0B14]/90 dark:text-purple-200">
                  {activeService.categoryLabel || "Service Division"}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h2
                  className="text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {activeService.name}
                </h2>

                <p className="mt-1.5 text-sm font-semibold text-purple-700 dark:text-purple-300">
                  {activeService.tagline}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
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

                {/* Price Callout & Combined Services Banner */}
                {(activeService.priceCallout || activeService.showComboBanner) && (
                  <div className="mt-7 space-y-4">
                    {activeService.priceCallout && (
                      <div className="flex items-center gap-2.5 rounded-2xl border border-purple-300/80 bg-purple-100/70 px-4 py-3 text-sm font-extrabold text-purple-950 dark:border-purple-700/70 dark:bg-purple-950/60 dark:text-purple-100">
                        <Tag className="h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300" />
                        <span>{activeService.priceCallout}</span>
                      </div>
                    )}

                    {activeService.showComboBanner && (
                      <div className="rounded-2xl border-2 border-purple-500/80 bg-gradient-to-br from-purple-100 via-purple-50 to-white p-5 shadow-md shadow-purple-500/10 dark:border-purple-400/70 dark:from-purple-950/80 dark:via-[#170F2E] dark:to-[#0F0B1C]">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-white dark:bg-purple-400 dark:text-slate-950">
                            <Sparkles className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-xs font-extrabold tracking-wider text-purple-800 uppercase dark:text-purple-300">
                              Multi-Stage Prototyping Bundle
                            </p>
                            <p className="mt-1 text-sm font-bold leading-snug text-slate-950 sm:text-base dark:text-white">
                              Need multiple services combined (for example, CAD + PCB Designing +
                              3D Printing)?
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-700 sm:text-sm dark:text-purple-200/90">
                              Mention all required stages in the enquiry form for a unified quote
                              and schedule.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Service Enquiry Form */}
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6 dark:border-purple-900/50 dark:bg-[#0D0B14]">
            <h3
              className="text-xl font-extrabold text-slate-950 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Service Enquiry
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Select the service you need and share your project scope and deadline.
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
                      projectDescription: "",
                      deadlineDate: "",
                      deadlineFlexibility: "",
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
                    Project Description *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.projectDescription}
                    onChange={(e) =>
                      setForm({ ...form, projectDescription: e.target.value })
                    }
                    placeholder="Outline your project goals, technical specifications, dimensions, or combined service stages..."
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                {/* Project Completion Deadline: Date Picker + Period/Flexibility Input */}
                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Project Completion Deadline
                  </label>
                  <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="relative sm:col-span-5">
                      <Calendar className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <input
                        type="date"
                        value={form.deadlineDate}
                        onChange={(e) =>
                          setForm({ ...form, deadlineDate: e.target.value })
                        }
                        aria-label="Target completion date"
                        className="w-full rounded-xl border border-purple-200 bg-purple-50/40 py-2.5 pr-3 pl-10 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <input
                        type="text"
                        value={form.deadlineFlexibility}
                        onChange={(e) =>
                          setForm({ ...form, deadlineFlexibility: e.target.value })
                        }
                        placeholder="Period / flexibility (e.g., 2 weeks, Flexible)"
                        className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>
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