import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Maximize2,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { productCategories, products, getProductSheetName } from "../data/btouchData";
import { submitToGoogleSheets } from "../utils/submitToGoogleSheets";
import { saveLocalEnquiry } from "../components/AuthSignInModal";

const DEMO_PROMPT_SESSION_KEY = "btouch-demo-intro-shown";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const categoryIcons = {
  healthcare: HeartPulse,
  industrial: Cpu,
  educational: GraduationCap,
};

export default function ProductsPage({ onBack, user }) {
  const list = Array.isArray(products) ? products : [];
  const categories = Array.isArray(productCategories) ? productCategories : [];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [showDemoStep, setShowDemoStep] = useState(false);
  const [isDemoBooking, setIsDemoBooking] = useState(false);

  // Zoom-in media modal state: { type: "image" | "video", url: string, title: string }
  const [zoomMedia, setZoomMedia] = useState(null);
  const [modalMuted, setModalMuted] = useState(false);
  const [videoErrors, setVideoErrors] = useState({});

  const [selectedVariant, setSelectedVariant] = useState("");
  const [customCombo, setCustomCombo] = useState("");
  const [selectedSubOption, setSelectedSubOption] = useState("");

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openZoomMedia = (type, url, title) => {
    if (!url) return;
    setModalMuted(false);
    setZoomMedia({ type, url, title });
  };

  const openEnquiryModal = (product) => {
    setActiveProduct(product);
    setSelectedVariant("");
    setCustomCombo("");
    setSelectedSubOption("");
    setFormState({
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
      message: "",
    });
    setSubmitted(false);

    const hasSeenDemoPopup =
      typeof window !== "undefined" &&
      sessionStorage.getItem(DEMO_PROMPT_SESSION_KEY) === "true";

    if (!hasSeenDemoPopup) {
      sessionStorage.setItem(DEMO_PROMPT_SESSION_KEY, "true");
      setIsDemoBooking(true);
      setShowDemoStep(true);
    } else {
      setIsDemoBooking(false);
      setShowDemoStep(false);
    }
  };

  const closeEnquiryModal = () => {
    setActiveProduct(null);
    setShowDemoStep(false);
    setSubmitted(false);
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!activeProduct) return;

    setSubmitting(true);
    const hasVariants = Array.isArray(activeProduct.variants) && activeProduct.variants.length > 0;
    const hasSubOptions =
      Array.isArray(activeProduct.subOptions) && activeProduct.subOptions.length > 0;

    let variantValue = "N/A";
    if (hasVariants) {
      variantValue =
        selectedVariant === "custom"
          ? `Custom Combination: ${customCombo || "Requested custom combination"}`
          : selectedVariant || "Not selected (Optional)";
    } else if (hasSubOptions) {
      variantValue = selectedSubOption || "Not selected (Optional)";
    }

    const targetSheet = isDemoBooking ? "Book a Demo" : getProductSheetName(activeProduct);
    const requestLabel = isDemoBooking
      ? "Book a Demo (Limited-Time Free Trial Slot)"
      : "Product Enquiry";

    await submitToGoogleSheets(targetSheet, {
      Product: activeProduct.title,
      Category: activeProduct.category || "General",
      RequestType: requestLabel,
      Variant: variantValue,
      Name: formState.name,
      Email: formState.email,
      Phone: formState.phone,
      Message: formState.message,
    });

    saveLocalEnquiry({
      category: isDemoBooking ? "DEMO BOOKING" : activeProduct.category?.toUpperCase() || "Product",
      itemTitle: activeProduct.title,
      variant: variantValue !== "N/A" ? `${variantValue} (${requestLabel})` : requestLabel,
      email: formState.email,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  const renderProductCard = (product) => {
    const showVariants = Array.isArray(product.variants) && product.variants.length > 0;
    const showSubOptions = Array.isArray(product.subOptions) && product.subOptions.length > 0;
    const showFeatures = Array.isArray(product.features) && product.features.length > 0;
    const hasImage = Boolean(product.imageUrl);
    const hasVideo = Boolean(product.videoUrl);
    const mediaKey = product.id || product.title;
    const videoFailed = Boolean(videoErrors[mediaKey]);

    return (
      <div
        key={mediaKey}
        className="flex flex-col justify-between rounded-3xl border border-purple-200/90 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-xl sm:p-7 dark:border-purple-900/50 dark:bg-[#0D0B14]"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800 dark:bg-[#581C87]/70 dark:text-purple-100">
              <Sparkles className="h-3.5 w-3.5" />
              {product.subHeading || "BTouch Hardware"}
            </span>
            <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
              Tab: {getProductSheetName(product)}
            </span>
          </div>

          <h3
            className="mt-4 text-2xl font-extrabold text-slate-950 dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {product.title}
          </h3>

          {product.tagline && (
            <p className="mt-1 text-sm font-semibold text-purple-700 dark:text-purple-300">
              {product.tagline}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          {showFeatures && (
            <div className="mt-5 border-t border-purple-100 pt-4 dark:border-purple-900/40">
              <p className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-purple-400">
                Key Features
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600 dark:bg-purple-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showVariants && (
            <div className="mt-5 space-y-2.5 border-t border-purple-100 pt-4 dark:border-purple-900/40">
              <p className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-purple-400">
                Available Variants
              </p>
              {product.variants.map((variant) => {
                const name = typeof variant === "string" ? variant : variant.name;
                const desc = typeof variant === "string" ? "" : variant.description;
                return (
                  <div
                    key={name}
                    className="rounded-2xl border border-purple-200/70 bg-purple-50/40 p-3 dark:border-purple-900/40 dark:bg-[#140F24]"
                  >
                    <p className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                      {name}
                    </p>
                    {desc && (
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {showSubOptions && (
            <div className="mt-5 space-y-2.5 border-t border-purple-100 pt-4 dark:border-purple-900/40">
              <p className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-purple-400">
                Available Configurations
              </p>
              {product.subOptions.map((opt) => (
                <div
                  key={opt.name}
                  className="rounded-2xl border border-purple-200/70 bg-purple-50/40 p-3 dark:border-purple-900/40 dark:bg-[#140F24]"
                >
                  <p className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                    {opt.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {opt.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Media Strip + Enquiry CTA */}
        <div className="mt-6 space-y-4 border-t border-purple-100 pt-5 dark:border-purple-900/40">
          {(hasImage || hasVideo) && (
            <div className="grid grid-cols-2 gap-3">
              {hasImage && (
                <button
                  type="button"
                  onClick={() => openZoomMedia("image", product.imageUrl, product.title)}
                  className="group relative h-36 overflow-hidden rounded-2xl border border-purple-200/80 bg-purple-50/40 text-left transition hover:border-purple-500 dark:border-purple-900/50 dark:bg-[#140F24]"
                >
                  <img
                    src={product.imageUrl}
                    alt={product.seoTitle || product.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-xl bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    <span>Photo</span>
                    <Maximize2 className="h-3 w-3" />
                  </span>
                </button>
              )}

              {hasVideo && (
                <button
                  type="button"
                  onClick={() =>
                    !videoFailed && openZoomMedia("video", product.videoUrl, product.title)
                  }
                  className="group relative h-36 overflow-hidden rounded-2xl border border-purple-200/80 bg-slate-950 text-left transition hover:border-purple-500 dark:border-purple-900/50"
                >
                  {!videoFailed ? (
                    <video
                      src={product.videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      onError={() =>
                        setVideoErrors((prev) => ({ ...prev, [mediaKey]: true }))
                      }
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-[11px] text-purple-200">
                      <span>Video file unavailable</span>
                      <span className="mt-0.5 text-[10px] text-purple-400">
                        Check public path / MP4 format
                      </span>
                    </div>
                  )}
                  <span className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-xl bg-purple-700/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    <span className="inline-flex items-center gap-1">
                      <Play className="h-3 w-3 fill-current" />
                      Video
                    </span>
                    <Maximize2 className="h-3 w-3" />
                  </span>
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => openEnquiryModal(product)}
            className="inline-flex w-full items-center justify-center rounded-2xl bg-purple-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-600 dark:bg-[#7E22CE] dark:hover:bg-[#9333EA]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    );
  };

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);
  const categoryProducts = list.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="products"
      className="bg-white py-16 sm:py-24 dark:bg-[#05030A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= LEVEL 1: THREE CATEGORY CARDS ================= */}
        {!selectedCategory && (
          <>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.2em] text-purple-700 uppercase dark:text-purple-400">
                  PRODUCTS & SOLUTIONS
                </p>
                <h2
                  className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Engineered for Real-World Impact
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  Select a division below to explore bionic prosthetics, rehabilitation assistive
                  technology, collaborative industrial robots, and educational hardware.
                </p>
              </div>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="self-start rounded-full border border-purple-300 px-4 py-2 text-xs font-semibold text-purple-800 transition hover:bg-purple-50 sm:self-auto dark:border-purple-800 dark:text-purple-200 dark:hover:bg-purple-950/50"
                >
                  Back to Home
                </button>
              )}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {categories.map((cat) => {
                const Icon = categoryIcons[cat.id] || Sparkles;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleOpenCategory(cat.id)}
                    className="group flex flex-col justify-between rounded-3xl border-2 border-purple-200/80 bg-white p-8 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C084FC] hover:shadow-[0_0_32px_rgba(192,132,252,0.32)] dark:border-purple-900/50 dark:bg-[#0D0B14] dark:hover:border-[#C084FC] dark:hover:shadow-[0_0_36px_rgba(192,132,252,0.28)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white dark:bg-[#1B1230] dark:text-purple-300 dark:group-hover:bg-[#7E22CE] dark:group-hover:text-white">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700 dark:bg-[#18112B] dark:text-purple-300">
                          {cat.countLabel}
                        </span>
                      </div>

                      <h3
                        className="mt-6 text-2xl font-extrabold text-slate-950 transition group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-300"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {cat.title}
                      </h3>

                      <p className="mt-1.5 text-sm font-semibold text-purple-700 dark:text-purple-300">
                        {cat.tagline}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-purple-700 transition group-hover:translate-x-1 dark:text-purple-300">
                      <span>Explore {cat.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ================= LEVEL 2: SELECTED CATEGORY SUB-PAGE ================= */}
        {selectedCategory && activeCategoryObj && (
          <>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-50/60 px-4 py-1.5 text-xs font-bold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-[#160F29] dark:text-purple-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Product Divisions
                </button>

                <h2
                  className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {activeCategoryObj.title}
                </h2>
                {activeCategoryObj.seoTitle && (
                  <p className="mt-2 text-sm font-semibold text-purple-700 sm:text-base dark:text-purple-300">
                    {activeCategoryObj.seoTitle}
                  </p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {activeCategoryObj.description}
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
              {categoryProducts.map(renderProductCard)}
            </div>
          </>
        )}
      </div>

      {/* ================= ZOOM-IN PHOTO / VIDEO LIGHTBOX MODAL ================= */}
      {zoomMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setZoomMedia(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-purple-500/40 bg-[#0D0B14] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-white sm:text-lg">
                {zoomMedia.title}
              </h3>

              <div className="flex items-center gap-2">
                {zoomMedia.type === "video" && (
                  <button
                    type="button"
                    onClick={() => setModalMuted((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-700/80 bg-purple-950/70 px-3 py-1.5 text-xs font-semibold text-purple-100 transition hover:bg-purple-900"
                  >
                    {modalMuted ? (
                      <>
                        <VolumeX className="h-4 w-4" />
                        <span>Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4" />
                        <span>Audio On</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setZoomMedia(null)}
                  aria-label="Close zoom preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-800/70 text-purple-200 transition hover:border-purple-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {zoomMedia.type === "image" ? (
              <img
                src={zoomMedia.url}
                alt={zoomMedia.title}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
            ) : (
              <video
                src={zoomMedia.url}
                controls
                autoPlay
                playsInline
                muted={modalMuted}
                className="max-h-[75vh] w-full rounded-2xl bg-black object-contain"
              />
            )}
          </div>
        </div>
      )}

      {/* ================= FIRST-TIME SESSION STEP 1: BOOK A DEMO POPUP ================= */}
      {activeProduct && showDemoStep && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={closeEnquiryModal}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-purple-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-800/70 dark:bg-[#0D0B14]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeEnquiryModal}
              aria-label="Close demo popup"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 text-slate-600 transition hover:border-purple-500 dark:border-purple-800/70 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800 dark:bg-[#581C87]/70 dark:text-purple-100">
              <Calendar className="h-3.5 w-3.5" />
              BTOUCH LIVE DEMO • LIMITED TIME
            </span>

            <h3
              className="mt-4 text-2xl font-extrabold text-slate-950 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Book a Demo
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Schedule a personalized demonstration of{" "}
              <span className="font-semibold text-slate-950 dark:text-white">
                {activeProduct.title}
              </span>{" "}
              with our engineering team—book your free trial slot now for a limited time.
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsDemoBooking(true);
                  setShowDemoStep(false);
                }}
                className="w-full rounded-2xl bg-purple-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-600 dark:bg-[#7E22CE] dark:hover:bg-[#9333EA]"
              >
                Book Now
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsDemoBooking(false);
                  setShowDemoStep(false);
                }}
                className="w-full rounded-2xl border border-purple-300 px-5 py-2.5 text-xs font-semibold text-purple-800 transition hover:bg-purple-50 dark:border-purple-800 dark:text-purple-200 dark:hover:bg-purple-950/50"
              >
                Skip & Continue to Enquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 2: ENQUIRY / BOOK DEMO FORM MODAL ================= */}
      {activeProduct && !showDemoStep && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={closeEnquiryModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-purple-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-800/70 dark:bg-[#0D0B14]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeEnquiryModal}
              aria-label="Close enquiry popup"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 text-slate-600 transition hover:border-purple-500 dark:border-purple-800/70 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-purple-600 dark:text-purple-400" />
                <h3 className="mt-4 text-2xl font-extrabold text-slate-950 dark:text-white">
                  {isDemoBooking ? "Demo Booking Submitted" : "Enquiry Submitted"}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Your {isDemoBooking ? "demo booking" : "enquiry"} for{" "}
                  <span className="font-semibold text-slate-950 dark:text-white">
                    {activeProduct.title}
                  </span>{" "}
                  has been sent to the{" "}
                  <span className="font-semibold text-purple-700 dark:text-purple-300">
                    {isDemoBooking ? "Book a Demo" : getProductSheetName(activeProduct)}
                  </span>{" "}
                  sheet tab.
                </p>
                <button
                  type="button"
                  onClick={closeEnquiryModal}
                  className="mt-6 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#7E22CE]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-purple-400">
                    {isDemoBooking
                      ? "Book a Demo • Limited-Time Free Trial Slot"
                      : `Enquiry Application • ${getProductSheetName(activeProduct)}`}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-950 dark:text-white">
                    {activeProduct.title}
                  </h3>
                </div>

                {Array.isArray(activeProduct.variants) && activeProduct.variants.length > 0 && (
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Preferred Variant (Optional)
                    </label>
                    <select
                      value={selectedVariant}
                      onChange={(e) => setSelectedVariant(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">Optional — No specific variant selected</option>
                      {activeProduct.variants.map((variant) => {
                        const name = typeof variant === "string" ? variant : variant.name;
                        return (
                          <option key={name} value={name}>
                            {name}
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
                        placeholder="Describe your custom variant combination"
                        className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                      />
                    )}
                  </div>
                )}

                {Array.isArray(activeProduct.subOptions) && activeProduct.subOptions.length > 0 && (
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                      Configuration Preference (Optional)
                    </label>
                    <select
                      value={selectedSubOption}
                      onChange={(e) => setSelectedSubOption(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="">Optional — Select Kit-Based or Vehicle-Based</option>
                      {activeProduct.subOptions.map((opt) => (
                        <option key={opt.name} value={opt.name}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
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
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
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
                      className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                    {isDemoBooking
                      ? "Preferred Date / Demo Requirements *"
                      : "Enquiry Details / Requirements *"}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-2.5 text-sm text-slate-900 dark:border-purple-800/70 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-600 disabled:opacity-60 dark:bg-[#7E22CE]"
                >
                  {submitting
                    ? "Submitting..."
                    : isDemoBooking
                    ? "Confirm Demo Booking"
                    : "Submit Enquiry"}
                  <Send className="h-4 w-4" />
                </button>

                {/* Small Book Now / Standard Enquiry Toggle Button at the End */}
                <div className="flex items-center justify-between border-t border-purple-100 pt-3 dark:border-purple-900/40">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {isDemoBooking
                      ? "Want to send a regular enquiry instead?"
                      : "Want a live demo (limited-time free trial slot)?"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsDemoBooking((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full border border-purple-300 bg-purple-50/80 px-3 py-1 text-xs font-bold text-purple-800 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-[#160F29] dark:text-purple-200"
                  >
                    <Calendar className="h-3 w-3" />
                    {isDemoBooking ? "Standard Enquiry" : "Book Now"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}