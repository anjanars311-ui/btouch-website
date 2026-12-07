import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { storyMilestones } from "../data/btouchData";

export default function StoryTimeline() {
  const total = storyMilestones.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedItem, setExpandedItem] = useState(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const isProgrammaticScroll = useRef(false);

  const scrollToMilestone = (index) => {
    const wrapped = ((index % total) + total) % total;
    setActiveIndex(wrapped);

    const cardEl = cardRefs.current[wrapped];
    const trackEl = trackRef.current;
    if (cardEl && trackEl) {
      isProgrammaticScroll.current = true;
      const targetLeft =
        cardEl.offsetLeft - (trackEl.clientWidth - cardEl.clientWidth) / 2;
      trackEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 450);
    }
  };

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    let rafId = null;
    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;
      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {
        const trackCenter = trackEl.scrollLeft + trackEl.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const cardCenter = card.offsetLeft + card.clientWidth / 2;
          const dist = Math.abs(trackCenter - cardCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex((prev) => (prev !== closestIdx ? closestIdx : prev));
      });
    };

    trackEl.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      trackEl.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [total]);

  const formatNum = (n) => String(n).padStart(2, "0");

  return (
    <section
      id="story"
      className="border-t border-purple-200/70 bg-white py-20 sm:py-24 dark:border-purple-900/30 dark:bg-[#05030A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-purple-600 uppercase dark:text-[#C084FC]">
              OUR STORY
            </p>
            <h2
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              The BTouch Journey
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Scroll sideways to bring each milestone into focus, or click any milestone to open
              its full story.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollToMilestone(activeIndex - 1)}
              aria-label="Previous milestone"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-300/80 text-purple-800 transition hover:border-purple-500 hover:bg-purple-50 dark:border-purple-700/70 dark:text-purple-200 dark:hover:bg-purple-950/50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <span className="min-w-[68px] text-center font-mono text-sm font-bold tracking-wider text-slate-700 dark:text-slate-300">
              {formatNum(activeIndex + 1)} / {formatNum(total)}
            </span>

            <button
              type="button"
              onClick={() => scrollToMilestone(activeIndex + 1)}
              aria-label="Next milestone"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-purple-300/80 text-purple-800 transition hover:border-purple-500 hover:bg-purple-50 dark:border-purple-700/70 dark:text-purple-200 dark:hover:bg-purple-950/50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Sideways Scroll Track */}
      <div
        ref={trackRef}
        className="mt-10 w-full snap-x snap-mandatory overflow-x-auto scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex min-w-max items-stretch gap-6 px-[7vw] sm:gap-8 sm:px-[16vw] lg:px-[22vw]">
          {storyMilestones.map((item, idx) => {
            const isFocused = idx === activeIndex;

            return (
              <div
                key={item.id || item.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => scrollToMilestone(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToMilestone(idx);
                  }
                }}
                className={`flex w-[86vw] max-w-[780px] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-3xl border transition-all duration-500 ease-out sm:w-[72vw] lg:w-[68vw] ${
                  isFocused
                    ? "z-10 scale-100 border-purple-500 bg-white p-6 opacity-100 blur-0 shadow-2xl shadow-purple-900/20 sm:p-8 dark:border-[#7E22CE] dark:bg-[#0A0514]"
                    : "scale-[0.94] border-purple-200/60 bg-purple-50/40 p-5 opacity-45 blur-[3.5px] hover:opacity-75 sm:p-7 dark:border-purple-950/80 dark:bg-[#090512]"
                }`}
              >
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-purple-100 px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-purple-800 uppercase dark:bg-[#581C87]/75 dark:text-purple-100">
                        {item.stepLabel}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedItem(item);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-purple-500 hover:text-purple-700 dark:border-purple-800/70 dark:text-slate-300 dark:hover:text-purple-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Expand
                      </button>
                    </div>

                    <h3
                      className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-bold text-purple-700 dark:text-[#C084FC]">
                      {item.tagline}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <div className="overflow-hidden rounded-2xl border border-purple-200/70 bg-purple-950/10 dark:border-purple-900/50">
                      <img
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="h-48 w-full object-cover sm:h-56"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expand Modal */}
      {expandedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setExpandedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-purple-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-800/70 dark:bg-[#0D0B14]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpandedItem(null)}
              aria-label="Close story modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 text-slate-600 transition hover:border-purple-500 dark:border-purple-800/70 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold tracking-wider text-purple-800 uppercase dark:bg-purple-950/70 dark:text-purple-300">
              {expandedItem.stepLabel}
            </span>

            <h3
              className="mt-3 pr-8 text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {expandedItem.title}
            </h3>

            <p className="mt-1 text-sm font-semibold text-purple-700 dark:text-purple-300">
              {expandedItem.tagline}
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-purple-200/70 dark:border-purple-900/50">
              <img
                src={expandedItem.image}
                alt={expandedItem.imageAlt || expandedItem.title}
                className="max-h-72 w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {expandedItem.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}