import { useState } from "react";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import { aboutPillars, aboutSectionContent } from "../data/btouchData";

const pillarIcons = [Compass, Eye, HeartHandshake];

export default function AboutVision() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="about"
      className="border-t border-purple-300/25 bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-xs font-bold tracking-[0.2em] text-purple-700 uppercase dark:text-purple-300">
            {aboutSectionContent.eyebrow}
          </p>
          <h2
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {aboutSectionContent.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-purple-100/90">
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
                className={`liquid-mirror rounded-3xl p-7 transition-all duration-300 sm:p-8 ${
                  isHighlighted ? "-translate-y-1 ring-2 ring-purple-400/70" : ""
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    isHighlighted
                      ? "bg-purple-700 text-white dark:bg-[#9333EA]"
                      : "bg-purple-100/90 text-purple-700 dark:bg-[#1E1633] dark:text-[#C084FC]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <p className="mt-6 text-[11px] font-extrabold tracking-[0.16em] text-purple-700 uppercase dark:text-purple-300">
                  {pillar.eyebrow}
                </p>

                <h3
                  className="mt-2 text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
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