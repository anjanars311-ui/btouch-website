import { useState } from "react";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import { aboutPillars, aboutSectionContent } from "../data/btouchData";

const pillarIcons = [Compass, Eye, HeartHandshake];

export default function AboutVision() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="about"
      className="border-t border-purple-200/70 bg-purple-50/30 py-20 sm:py-24 dark:border-purple-900/30 dark:bg-[#070510]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-xs font-bold tracking-[0.2em] text-purple-600 uppercase dark:text-purple-400">
            {aboutSectionContent.eyebrow}
          </p>
          <h2
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {aboutSectionContent.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {aboutSectionContent.subtitle}
          </p>
        </div>

        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {aboutPillars.map((pillar, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];
            const isHighlighted = hoveredIndex === index;

            return (
              <div
                key={pillar.title}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
                  isHighlighted
                    ? "border-purple-500 bg-white shadow-xl shadow-purple-600/15 dark:border-[#9333EA] dark:bg-[#0B0D17] dark:shadow-purple-900/30"
                    : "border-purple-200/80 bg-white/80 dark:border-slate-800/90 dark:bg-[#090B14]"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    isHighlighted
                      ? "bg-[#9333EA] text-white"
                      : "bg-purple-100 text-purple-600 dark:bg-[#1E1633] dark:text-[#A855F7]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <p className="mt-6 text-[11px] font-extrabold tracking-[0.16em] text-emerald-600 uppercase dark:text-[#34D399]">
                  {pillar.eyebrow}
                </p>

                <h3
                  className="mt-2 text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}