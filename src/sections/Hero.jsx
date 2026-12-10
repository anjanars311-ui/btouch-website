import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Wrench,
  Cpu,
  Bot,
  Code2,
  Printer,
  GraduationCap,
  HeartPulse,
  Factory,
  Layers,
} from "lucide-react";
import { siteConfig } from "../data/btouchData";
import BorderGlow from "../components/BorderGlow";
import InteractiveWaveGrid from "../components/InteractiveWaveGrid";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero({ onOpenPage, onScrollToCareers }) {
  const heroRef = useRef(null);
  const logoStageRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Scroll-driven brightness & ambient lavender shadow animation on the Hero Logo
      gsap.fromTo(
        logoStageRef.current,
        {
          filter: "brightness(1) drop-shadow(0 8px 18px rgba(147, 51, 234, 0.16))",
          y: 0,
          scale: 1,
        },
        {
          filter: "brightness(1.24) drop-shadow(0 22px 38px rgba(168, 85, 247, 0.48))",
          y: -18,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="relative overflow-hidden pb-16 sm:pb-24">
      {/* Hero Banner with Interactive Cursor Wave Grid */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-purple-100/90 via-purple-50/75 to-white dark:from-[#180E2B] dark:via-[#100A1E] dark:to-[#07060B]">
        <InteractiveWaveGrid />

        <div className="pointer-events-none absolute top-1/2 -right-24 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-purple-400/20 blur-3xl sm:h-[420px] sm:w-[420px] dark:bg-purple-600/20" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h1
                className="hero-stagger text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[48px] dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.12 }}
              >
                {siteConfig.heroTitleLine1}{" "}
                <span className="bg-gradient-to-r from-purple-800 via-violet-700 to-purple-600 bg-clip-text text-transparent dark:from-purple-200 dark:via-violet-200 dark:to-purple-400">
                  {siteConfig.heroTitleHighlight}
                </span>
              </h1>

              <blockquote className="hero-stagger mt-4 max-w-xl border-l-2 border-purple-600 pl-4 text-sm font-medium italic leading-relaxed text-slate-800 sm:text-base dark:border-purple-400 dark:text-purple-100">
                {siteConfig.companyQuote}
              </blockquote>

              <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenPage("products")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-700/25 transition hover:bg-purple-600 dark:bg-purple-400 dark:text-slate-950 dark:hover:bg-purple-300"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onScrollToCareers}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-400/80 bg-white/85 px-6 py-3 text-sm font-semibold text-purple-950 backdrop-blur-xs transition hover:border-purple-700 hover:bg-white dark:border-purple-600/70 dark:bg-purple-950/60 dark:text-purple-100 dark:hover:border-purple-400"
                >
                  Career at BTouch
                </button>
              </div>
            </div>

            {/* GSAP Scroll-Animated Logo Stage (Brightness + Shadow Depth) */}
            <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
              <div
                ref={logoStageRef}
                className="relative flex items-center justify-center will-change-transform"
              >
                <img
                  src={siteConfig.logoLight}
                  alt="BTouch Logo"
                  className="block max-h-[165px] w-full max-w-[290px] object-contain mix-blend-multiply sm:max-h-[195px] sm:max-w-[340px] dark:hidden"
                />
                <img
                  src={siteConfig.logoDark}
                  alt="BTouch Logo"
                  className="hidden max-h-[165px] w-full max-w-[290px] object-contain mix-blend-screen sm:max-h-[195px] sm:max-w-[340px] dark:block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Interactive Gateway: Services & Products */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold tracking-[0.2em] text-purple-700 uppercase dark:text-purple-300">
            Explore BTouch Ecosystem
          </p>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Select a division to dive in
          </span>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* SERVICES CARD */}
          <BorderGlow
            onClick={() => onOpenPage("services")}
            className="group min-h-[270px] transition-transform duration-300 hover:-translate-y-1.5"
            glowColor="275 85 75"
            borderRadius={22}
            colors={["#c084fc", "#a855f7", "#e879f9"]}
            animated={true}
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white dark:bg-purple-950/80 dark:text-purple-300 dark:group-hover:bg-purple-500 dark:group-hover:text-slate-950">
                    <Wrench className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-xs font-bold text-purple-800 transition group-hover:bg-purple-700 group-hover:text-white dark:border-purple-700/60 dark:bg-purple-950/60 dark:text-purple-200 dark:group-hover:bg-purple-500 dark:group-hover:text-slate-950">
                    Open Services
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                <h2
                  className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Services
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  End-to-end hardware, software, AI automation, digital growth, and academic
                  mentorship built for startups, enterprises, and institutions.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-purple-100 pt-5 dark:border-purple-900/40">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Code2 className="h-3.5 w-3.5" /> Software & IoT
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Layers className="h-3.5 w-3.5" /> CAD & PCB
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Printer className="h-3.5 w-3.5" /> 3D Printing
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Bot className="h-3.5 w-3.5" /> AI Agents & Marketing
                </span>
              </div>
            </div>
          </BorderGlow>

          {/* PRODUCTS CARD (Unified Lavender Theme) */}
          <BorderGlow
            onClick={() => onOpenPage("products")}
            className="group min-h-[270px] transition-transform duration-300 hover:-translate-y-1.5"
            glowColor="275 85 75"
            borderRadius={22}
            colors={["#c084fc", "#a855f7", "#e879f9"]}
            animated={true}
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white dark:bg-purple-950/80 dark:text-purple-300 dark:group-hover:bg-purple-500 dark:group-hover:text-slate-950">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-xs font-bold text-purple-800 transition group-hover:bg-purple-700 group-hover:text-white dark:border-purple-700/60 dark:bg-purple-950/60 dark:text-purple-200 dark:group-hover:bg-purple-500 dark:group-hover:text-slate-950">
                    Explore Products
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                <h2
                  className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Products
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  Proprietary bionic prosthetics, collaborative industrial robotics, enterprise CRM
                  platforms, and institutional STEM labs.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-purple-100 pt-5 dark:border-purple-900/40">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <HeartPulse className="h-3.5 w-3.5" /> Healthcare
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Factory className="h-3.5 w-3.5" /> Industrial
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <Code2 className="h-3.5 w-3.5" /> Software
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200/70 bg-purple-50/80 px-3 py-1.5 text-xs font-semibold text-purple-900 dark:border-purple-800/60 dark:bg-purple-950/50 dark:text-purple-200">
                  <GraduationCap className="h-3.5 w-3.5" /> Educational
                </span>
              </div>
            </div>
          </BorderGlow>
        </div>
      </div>
    </section>
  );
}