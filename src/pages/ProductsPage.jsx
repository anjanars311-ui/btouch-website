import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  HeartPulse,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { productCategories, products, getProductSheetName } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";
import { saveLocalEnquiry } from "../components/AuthSignInModal";
import BorderGlow from "../components/BorderGlow";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const categoryIcons = {
  healthcare: HeartPulse,
  industrial: Cpu,
  software: Code2,
  educational: GraduationCap,
};

export default function ProductsPage({ onBack, user }) {
  const formRef = useRef(null);
  const list = Array.isArray(products) ? products : [];
  const categories = Array.isArray(productCategories) ? productCategories : [];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

  // Form inside pop-up starts hidden until user clicks "Enquire Now" or "Book a Demo"
  const [formOpen, setFormOpen] = useState(false);
  const [isDemoBooking, setIsDemoBooking] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("");
  const [customCombo, setCustomCombo] = useState("");

  const [formState, setFormState] = useState({
    ...initialForm,
    name: user?.name || "",
    email: user?.email || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user) {
      setFormState((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user]);

  const handleOpenCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setSelectedVariant("");
    setCustomCombo("");
    setFormOpen(false);
    setIsDemoBooking(false);
    setSubmitted(false);
    setFormState({
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
      message: "",
    });
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setFormOpen(false);
    setSubmitted(false);
  };

  const openModalForm = (demoMode) => {
    setIsDemoBooking(demoMode);
    setFormOpen(true);
    setSubmitted(false);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setSubmitting(true);
    const hasVariants =
      Array.isArray(selectedProduct.variants) && selectedProduct.variants.length > 0;

    const variantValue = hasVariants
      ? selectedVariant === "custom"
        ? `Custom Combination: ${customCombo || "Requested custom combination"}`
        : selectedVariant || "Not selected (Optional)"
      : "N/A";

    const targetSheet = isDemoBooking
      ? "Book a Demo"
      : getProductSheetName(selectedProduct);
    const requestLabel = isDemoBooking
      ? "Book a Demo (Limited-Time Free Trial Slot)"
      : "Product Enquiry";

    await submitToGoogleSheets(targetSheet, {
      Product: selectedProduct.title,
      Category: selectedProduct.category || "General",
      RequestType: requestLabel,
      Variant: variantValue,
      Name: formState.name,
      Email: formState.email,
      Phone: formState.phone,
      Message: formState.message,
    });

    saveLocalEnquiry({
      category: isDemoBooking
        ? "DEMO BOOKING"
        : selectedProduct.category?.toUpperCase() || "Product",
      itemTitle: selectedProduct.title,
      variant: variantValue !== "N/A" ? `${variantValue} (${requestLabel})` : requestLabel,
      email: formState.email,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);
  const categoryProducts = list.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="min-h-screen bg-transparent py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= LEVEL 1: FOUR DIVISION BOXES ================= */}
        {!selectedCategory && (
          <>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-purple-700 uppercase dark:text-purple-300">
                  PRODUCTS & PLATFORMS
                </p>
                <h1
                  className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Products
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-purple-100/90">
                  Select a division below to explore our Healthcare, Industrial, Software, and
                  Educational products.
                </p>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="liquid-mirror inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-bold text-purple-900 transition hover:scale-[1.02] sm:self-auto dark:text-purple-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Home
                </button>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => {
                const Icon = categoryIcons[cat.id] || Sparkles;
                return (
                  <BorderGlow
                    key={cat.id}
                    onClick={() => handleOpenCategory(cat.id)}
                    className="group h-full transition-transform duration-300 hover:-translate-y-1"
                    glowColor="275 95 72"
                    borderRadius={20}
                    colors={["#c084fc", "#a855f7", "#e879f9"]}
                    animated={true}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100/90 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white dark:bg-[#1B1230] dark:text-purple-300 dark:group-hover:bg-[#7E22CE] dark:group-hover:text-white">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="rounded-full bg-purple-100/80 px-2.5 py-1 text-[11px] font-bold text-purple-800 dark:bg-[#18112B] dark:text-purple-300">
                            {cat.countLabel}
                          </span>
                        </div>

                        <h2
                          className="mt-4 text-lg font-extrabold text-slate-950 transition group-hover:text-purple-700 sm:text-xl dark:text-white dark:group-hover:text-purple-300"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          {cat.title}
                        </h2>

                        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                          {cat.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 transition group-hover:translate-x-1 dark:text-purple-300">
                        <span>View Products</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </BorderGlow>
                );
              })}
            </div>
          </>
        )}

        {/* ================= LEVEL 2: DIVISION HEADER + COMPACT PRODUCT CARDS ================= */}
        {selectedCategory && activeCategoryObj && (
          <>
            <div className="max-w-3xl">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedProduct(null);
                }}
                className="liquid-mirror inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-purple-900 transition hover:scale-[1.02] dark:text-purple-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All Product Divisions
              </button>

              <h1
                className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {activeCategoryObj.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-purple-100/90 sm:text-base">
                {activeCategoryObj.shortDescription}
              </p>
            </div>

            {/* Mobile: Horizontal Swipe Pipeline | Desktop: Compact 4-Per-Row Grid */}
            <div className="mt-7 flex gap-3 overflow-x-auto pb-2 sm:mt-9 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
              {categoryProducts.map((product) => {
                const key = product.id || product.title;
                const imgBroken = Boolean(imageErrors[key]);
                const CategoryIcon = categoryIcons[product.category] || Cpu;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectProduct(product)}
                    className="liquid-mirror group flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-purple-400/70 sm:w-auto sm:shrink"
                  >
                    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-gradient-to-b from-purple-200/45 via-purple-100/30 to-white/45 p-2 dark:from-[#1B1230]/80 dark:via-[#120C22]/75 dark:to-[#090710]/85">
                      {product.imageUrl && !imgBroken ? (
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          onError={() =>
                            setImageErrors((prev) => ({ ...prev, [key]: true }))
                          }
                          className="h-full w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-purple-800 dark:text-purple-200">
                          <CategoryIcon className="h-9 w-9" />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 p-3.5 sm:p-4">
                      <h2
                        className="line-clamp-1 text-sm font-extrabold text-slate-950 transition group-hover:text-purple-700 sm:text-base dark:text-white dark:group-hover:text-purple-300"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {product.title}
                      </h2>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-100/90 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white sm:h-8 sm:w-8 dark:bg-purple-950/70 dark:text-purple-300 dark:group-hover:bg-purple-400 dark:group-hover:text-slate-950">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* ================= CENTERED PRODUCT POP-UP MODAL ================= */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-4"
          onClick={closeProductModal}
        >
          <div
            className="liquid-mirror relative max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-purple-200/60 pb-3.5 dark:border-purple-800/40">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100/90 px-3 py-1 text-xs font-bold text-purple-900 dark:bg-[#581C87]/70 dark:text-purple-100">
                <Sparkles className="h-3.5 w-3.5" />
                {activeCategoryObj?.title || "BTouch Product"}
              </span>

              <button
                type="button"
                onClick={closeProductModal}
                aria-label="Close product modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-300/70 bg-white/70 text-slate-700 transition hover:border-purple-500 dark:border-purple-800/70 dark:bg-slate-950/60 dark:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Product Details (No Image Inside Pop-Up) */}
            <div className="mt-4">
              <h2
                className="text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {selectedProduct.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
                {selectedProduct.shortDescription}
              </p>

              {Array.isArray(selectedProduct.highlights) &&
                selectedProduct.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-purple-200/70 bg-white/60 p-4 dark:border-purple-800/40 dark:bg-[#130E22]/75">
                    {selectedProduct.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-700 dark:text-purple-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
            </div>

            {/* Action Buttons Right Below Description */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => openModalForm(false)}
                className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${
                  formOpen && !isDemoBooking
                    ? "bg-purple-700 text-white shadow-md shadow-purple-700/20 dark:bg-[#7E22CE]"
                    : "border-2 border-purple-400/80 bg-white/80 text-purple-950 hover:border-purple-600 dark:border-purple-700 dark:bg-[#160F29]/80 dark:text-purple-100"
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Enquire Now
              </button>

              <button
                type="button"
                onClick={() => openModalForm(true)}
                className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${
                  formOpen && isDemoBooking
                    ? "bg-purple-700 text-white shadow-md shadow-purple-700/20 dark:bg-[#7E22CE]"
                    : "border-2 border-purple-400/80 bg-white/80 text-purple-950 hover:border-purple-600 dark:border-purple-700 dark:bg-[#160F29]/80 dark:text-purple-100"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Book a Demo
              </button>
            </div>

            {/* Collapsible Form (Appears Only When Enquire Now or Book a Demo Is Clicked) */}
            {formOpen && (
              <div
                ref={formRef}
                className="mt-5 rounded-2xl border border-purple-200/80 bg-white/65 p-4 sm:p-5 dark:border-purple-800/50 dark:bg-[#130E22]/80"
              >
                {submitted ? (
                  <div className="py-5 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-purple-700 dark:text-purple-300" />
                    <h3 className="mt-2.5 text-lg font-extrabold text-slate-950 dark:text-white">
                      {isDemoBooking ? "Demo Booking Submitted" : "Enquiry Submitted"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                      Your {isDemoBooking ? "demo request" : "enquiry"} for{" "}
                      <span className="font-semibold text-slate-950 dark:text-white">
                        {selectedProduct.title}
                      </span>{" "}
                      has been recorded.
                    </p>
                    <button
                      type="button"
                      onClick={closeProductModal}
                      className="mt-4 rounded-full bg-purple-700 px-6 py-2 text-sm font-semibold text-white dark:bg-[#7E22CE]"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                    <div>
                      <p className="text-[11px] font-extrabold tracking-wider text-purple-700 uppercase dark:text-purple-300">
                        {isDemoBooking ? "Live Demo Slot" : "Product Enquiry"}
                      </p>
                      <h3 className="text-base font-extrabold text-slate-950 sm:text-lg dark:text-white">
                        {isDemoBooking
                          ? `Book a Free Trial Demo — ${selectedProduct.title}`
                          : `Enquire Now — ${selectedProduct.title}`}
                      </h3>
                    </div>

                    {Array.isArray(selectedProduct.variants) &&
                      selectedProduct.variants.length > 0 && (
                        <div>
                          <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                            Configuration / Variant (Optional)
                          </label>
                          <select
                            value={selectedVariant}
                            onChange={(e) => setSelectedVariant(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3.5 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                          >
                            <option value="">Optional — Select configuration</option>
                            {selectedProduct.variants.map((variant) => {
                              const name =
                                typeof variant === "string" ? variant : variant.name;
                              return (
                                <option key={name} value={name}>
                                  {name}
                                </option>
                              );
                            })}
                            <option value="custom">Custom Configuration</option>
                          </select>

                          {selectedVariant === "custom" && (
                            <input
                              type="text"
                              value={customCombo}
                              onChange={(e) => setCustomCombo(e.target.value)}
                              placeholder="Describe your custom configuration"
                              className="mt-2 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3.5 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                            />
                          )}
                        </div>
                      )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="+91 XXXXX XXXXX"
                          className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                        {isDemoBooking
                          ? "Preferred Date / Demo Notes *"
                          : "Requirements / Message *"}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        placeholder={
                          isDemoBooking
                            ? "Share preferred date, time, or clinic/institution details..."
                            : "Tell us your requirements, quantity, or questions..."
                        }
                        className="mt-1 w-full rounded-xl border border-purple-200/80 bg-white/90 px-3.5 py-2 text-sm text-slate-950 dark:border-purple-800/70 dark:bg-slate-950/85 dark:text-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-700/20 transition hover:bg-purple-600 disabled:opacity-60 dark:bg-[#7E22CE] dark:hover:bg-[#9333EA]"
                    >
                      {submitting
                        ? "Submitting..."
                        : isDemoBooking
                        ? "Confirm Demo Booking"
                        : "Send Enquiry"}
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}