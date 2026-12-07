import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Send,
  X,
  Hand,
  Footprints,
  Bot,
  Accessibility,
  HeartPulse,
  Home,
} from "lucide-react";
import { products, getProductSheetName } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";

const categories = [
  "All",
  "Upper Limb",
  "Lower Limb",
  "Robotics",
  "Smart Mobility",
  "Home Automation",
  "Clinical & Rehab",
];

const categoryIcons = {
  "Upper Limb": Hand,
  "Lower Limb": Footprints,
  Robotics: Bot,
  "Smart Mobility": Accessibility,
  "Home Automation": Home,
  "Clinical & Rehab": HeartPulse,
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState("");
  const [customCombo, setCustomCombo] = useState("");
  const [formState, setFormState] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const openEnquiryModal = (product) => {
    setActiveProduct(product);
    setSelectedVariant(product.variants?.[0]?.name || "");
    setCustomCombo("");
    setFormState(initialForm);
    setSubmitted(false);
  };

  const closeEnquiryModal = () => {
    setActiveProduct(null);
    setSubmitted(false);
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!activeProduct) return;

    setSubmitting(true);
    const targetSheet = getProductSheetName(activeProduct);
    const variantSummary = activeProduct.variants?.length
      ? selectedVariant === "custom"
        ? `Custom Combination: ${customCombo || "Custom mix requested"}`
        : selectedVariant || "Not specified"
      : "Standard";

    await submitToGoogleSheets(targetSheet, {
      Product: activeProduct.name || activeProduct.title,
      Category: activeProduct.category || "",
      Variant: variantSummary,
      Name: formState.name,
      Email: formState.email,
      Phone: formState.phone,
      Message: formState.message,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="products"
      className="border-t border-slate-200/70 bg-white/60 py-20 sm:py-28 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-sky-600 uppercase dark:text-sky-400">
              Products & Solutions
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Assistive & Mobility Hardware
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Purpose-built prosthetics, robotic systems, smart mobility aids, and home automation
              designed for everyday reliability.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => {
            const Icon = categoryIcons[product.category] || Bot;
            const displayName = product.name || product.title;

            return (
              <motion.article
                key={product.id || displayName}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-xl dark:border-slate-800 dark:bg-[#0F1623]"
              >
                <div>
                  {product.image && (
                    <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800">
                      <img
                        src={product.image}
                        alt={displayName}
                        className="h-44 w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {product.category}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3
                    className="mt-5 text-xl font-bold text-slate-900 dark:text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {displayName}
                  </h3>

                  {product.tagline && (
                    <p className="mt-1.5 text-sm font-medium text-sky-700 dark:text-sky-300">
                      {product.tagline}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {product.description}
                  </p>

                  {product.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {product.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openEnquiryModal(product)}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  Enquire Now
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Product Enquiry Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={closeEnquiryModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#0F1623]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeEnquiryModal}
              aria-label="Close enquiry modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-500 dark:border-slate-700 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                  Enquiry Submitted
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Your enquiry for{" "}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {activeProduct.name || activeProduct.title}
                  </span>{" "}
                  has been routed to the{" "}
                  <span className="font-semibold text-sky-700 dark:text-sky-300">
                    {getProductSheetName(activeProduct)}
                  </span>{" "}
                  sheet tab.
                </p>
                <button
                  type="button"
                  onClick={closeEnquiryModal}
                  className="mt-6 rounded-full bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-sky-600 uppercase dark:text-sky-400">
                    Product Enquiry • {getProductSheetName(activeProduct)}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {activeProduct.name || activeProduct.title}
                  </h3>
                </div>

                {activeProduct.variants?.length > 0 && (
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Select Variant (Optional)
                    </label>
                    <select
                      value={selectedVariant}
                      onChange={(e) => setSelectedVariant(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      {activeProduct.variants.map((variant) => {
                        const label = typeof variant === "string" ? variant : variant.name;
                        return (
                          <option key={label} value={label}>
                            {label}
                          </option>
                        );
                      })}
                      <option value="custom">Custom Combination</option>
                    </select>

                    {selectedVariant === "custom" && (
                      <input
                        type="text"
                        value={customCombo}
                        onChange={(e) => setCustomCombo(e.target.value)}
                        placeholder="Describe your custom variant requirements"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Requirements / Message *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950"
                >
                  {submitting ? "Submitting..." : "Send Enquiry"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}