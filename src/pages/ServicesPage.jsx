import { useEffect, useRef, useState } from "react";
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
  const dateInputRef = useRef(null);
  const formSectionRef = useRef(null);

  const [selectedServiceId, setSelectedServiceId] = useState(servicesList[0].id);
  const [imageErrors, setImageErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showMobileForm, setShowMobileForm] = useState(false);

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

  const handleOpenEnquiryForm = () => {
    setShowMobileForm(true);
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  };

  const handleOpenDatePicker = () => {
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
    }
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
    <div className="min-h-screen bg-transparent py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="liquid-mirror inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-purple-900 transition hover:scale-[1.02] dark:text-purple-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="mt-5 max-w-3xl sm:mt-6">
          <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-300">
            Engineering, AI & Digital Solutions
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our Services
          </h1>
          <p className="mt-2.5 text-sm text-slate-700 sm:mt-3 sm:text-base dark:text-purple-100/90">
            Select a service division below to review capabilities and submit your project
            requirements.
          </p>
        </div>

        {/* Mobile: Horizontal Pipeline Scroll | Desktop: 8-Card Grid */}
        <div className="mt-6 flex gap-2.5 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:pb-0 lg:grid-cols-8">
          {servicesList.map((service) => {
            const Icon = serviceIcons[service.id] || Cpu;
            const active = service.id === selectedServiceId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelectService(service)}
                className={`liquid-mirror flex w-36 shrink-0 flex-col items-start rounded-2xl p-3 text-left transition sm:w-auto sm:shrink sm:p-4 ${
                  active
                    ? "ring-2 ring-purple-600 dark:ring-purple-400"
                    : "opacity-90 hover:opacity-100"
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${
                    active
                      ? "bg-purple-700 text-white dark:bg-purple-500 dark:text-slate-950"
                      : "bg-purple-100/90 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="mt-2 block text-xs font-bold leading-snug text-slate-950 sm:mt-2.5 sm:text-sm dark:text-white">
                  {service.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Showcase (Option A: 3:4 Portrait Split) + Service Enquiry Form */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
          {/* Left: Selected Service Showcase */}
          <div className="liquid-mirror flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-7">
            <div className="grid h-full grid-cols-1 sm:grid-cols-12">
              {/* Desktop 3:4 Portrait Image Column */}
              <div className="relative hidden overflow-hidden bg-purple-950/20 sm:col-span-5 sm:block">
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
                  <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-2 p-6 text-purple-800 dark:text-purple-200">
                    <ActiveIcon className="h-12 w-12" />
                    <span className="text-center text-xs font-bold tracking-wider uppercase">
                      {activeService.name}
                    </span>
                  </div>
                )}
                <span className="liquid-mirror absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider text-purple-950 uppercase dark:text-purple-100">
                  {activeService.categoryLabel || "Service Division"}
                </span>
              </div>

              {/* Content Column (Includes Compact 3:4 Thumbnail on Mobile) */}
              <div className="p-5 sm:col-span-7 sm:p-7">
                <div className="flex items-start gap-3.5 sm:block">
                  {/* Mobile-Only 3:4 Portrait Thumbnail */}
                  <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-2xl border border-purple-200/70 bg-purple-100/50 sm:hidden dark:border-purple-800/50 dark:bg-[#1B1230]">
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
                      <div className="flex h-full w-full items-center justify-center text-purple-700 dark:text-purple-300">
                        <ActiveIcon className="h-7 w-7" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-purple-100/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-purple-900 uppercase sm:hidden dark:bg-purple-950/80 dark:text-purple-200">
                      {activeService.categoryLabel || "Service Division"}
                    </span>
                    <h2
                      className="mt-1 text-xl font-extrabold text-slate-950 sm:mt-0 sm:text-2xl lg:text-3xl dark:text-white"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {activeService.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-purple-700 sm:text-sm dark:text-purple-300">
                      {activeService.tagline}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeService.description}
                </p>

                {/* Mobile-only Enquiry CTA right below description */}
                <div className="mt-4 sm:hidden">
                  <button
                    type="button"
                    onClick={handleOpenEnquiryForm}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-purple-700/20 dark:bg-purple-500 dark:text-slate-950"
                  >
                    Enquire Now
                    <Send className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 border-t border-purple-200/60 pt-4 dark:border-purple-800/40">
                  <p className="text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                    What We Provide
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-slate-800 sm:text-sm dark:text-slate-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(activeService.priceCallout || activeService.showComboBanner) && (
                  <div className="mt-5 space-y-3">
                    {activeService.priceCallout && (
                      <div className="flex items-center gap-2 rounded-xl border border-purple-300/80 bg-purple-100/75 px-3.5 py-2.5 text-xs font-extrabold text-purple-950 sm:text-sm dark:border-purple-700/70 dark:bg-purple-950/70 dark:text-purple-100">
                        <Tag className="h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300" />
                        <span>{activeService.priceCallout}</span>
                      </div>
                    )}

                    {activeService.showComboBanner && (
                      <div className="rounded-2xl border border-purple-500/70 bg-purple-100/65 p-3.5 sm:p-4 dark:border-purple-400/60 dark:bg-purple-950/70">
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-700 text-white dark:bg-purple-400 dark:text-slate-950">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-[11px] font-extrabold tracking-wider text-purple-800 uppercase dark:text-purple-300">
                              Multi-Stage Prototyping Bundle
                            </p>
                            <p className="mt-0.5 text-xs font-bold leading-snug text-slate-950 sm:text-sm dark:text-white">
                              Need CAD + PCB Designing + 3D Printing combined?
                            </p>
                            <p className="mt-0.5 text-xs text-slate-700 dark:text-purple-200/90">
                              Mention all stages in the enquiry form for a unified quote.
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

          {/* Right: Service Enquiry Form (Hidden on mobile until "Enquire Now" is tapped; always visible on desktop) */}
          <div
            ref={formSectionRef}
            className={`liquid-mirror rounded-3xl p-5 sm:block sm:p-7 lg:col-span-5 ${
              showMobileForm ? "block" : "hidden"
            }`}
          >
            <h3
              className="text-xl font-extrabold text-slate-950 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Service Enquiry
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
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
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-700 dark:text-slate-300">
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
                  <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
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
                    className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-3 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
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
                    <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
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
                    className="mt-1.5 w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                  />
                </div>

                {/* Project Completion Deadline: Period Input + Single Right-Side Lavender Calendar Button */}
                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                    Project Completion Deadline
                  </label>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={
                          form.deadlineFlexibility || form.deadlineDate || ""
                        }
                        onChange={(e) =>
                          setForm({ ...form, deadlineFlexibility: e.target.value })
                        }
                        placeholder="Period / flexibility (e.g., 2 weeks, Flexible)"
                        className="w-full rounded-xl border border-purple-200/80 bg-white/85 px-4 py-2.5 text-sm text-slate-950 outline-none focus:border-purple-600 dark:border-purple-800/70 dark:bg-slate-950/75 dark:text-white"
                      />
                      <input
                        ref={dateInputRef}
                        type="date"
                        value={form.deadlineDate}
                        onChange={(e) => {
                          const picked = e.target.value;
                          setForm({
                            ...form,
                            deadlineDate: picked,
                            deadlineFlexibility: picked,
                          });
                        }}
                        aria-label="Target completion date"
                        className="pointer-events-none sr-only"
                        tabIndex={-1}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleOpenDatePicker}
                      aria-label="Pick target completion date"
                      className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-800 transition hover:bg-purple-200 dark:border-purple-500/60 dark:bg-purple-500/25 dark:text-purple-200 dark:hover:bg-purple-500/40"
                    >
                      <Calendar className="h-4 w-4" />
                    </button>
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