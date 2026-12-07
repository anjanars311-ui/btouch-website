import { motion } from "framer-motion";
import { ArrowRight, Wrench, Cpu, Sparkles } from "lucide-react";
import { siteConfig } from "../data/btouchData";

export default function Hero({ onOpenPage, onScrollToCareers }) {
  return (
    <section className="relative overflow-hidden pb-12 sm:pb-16">
      {/* Compact Edge-to-Edge Banner */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-white dark:from-[#1A102E] dark:via-[#110C1F] dark:to-[#07060B]">
        <div className="pointer-events-none absolute top-1/2 -right-24 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-purple-400/25 blur-3xl sm:h-[360px] sm:w-[360px] dark:bg-purple-600/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-300/70 via-purple-100/55 to-transparent dark:from-purple-950/90 dark:via-[#140D26]/70 dark:to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
          <div className="grid min-h-[250px] grid-cols-1 items-center gap-6 lg:min-h-[270px] lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-white/75 px-3.5 py-1 text-[11px] font-bold tracking-wider text-purple-900 uppercase backdrop-blur-xs dark:border-purple-700/60 dark:bg-purple-950/60 dark:text-purple-200">
                <Sparkles className="h-3 w-3 text-purple-700 dark:text-purple-300" />
                {siteConfig.heroBadge}
              </div>

              <h1
                className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.1 }}
              >
                {siteConfig.heroTitleLine1}{" "}
                <span className="bg-gradient-to-r from-purple-800 via-violet-700 to-purple-600 bg-clip-text text-transparent dark:from-purple-200 dark:via-violet-200 dark:to-purple-400">
                  {siteConfig.heroTitleHighlight}
                </span>
              </h1>

              <blockquote className="mt-3 max-w-xl border-l-2 border-purple-600 pl-3.5 text-sm font-medium italic leading-snug text-slate-800 sm:text-base dark:border-purple-400 dark:text-purple-100">
                {siteConfig.companyQuote}
              </blockquote>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPage("products")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-700/20 transition hover:bg-purple-600 dark:bg-purple-400 dark:text-slate-950 dark:hover:bg-purple-300"
                >
                  View Products
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onScrollToCareers}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-400/80 bg-white/80 px-6 py-2.5 text-sm font-semibold text-purple-950 backdrop-blur-xs transition hover:border-purple-700 hover:bg-white dark:border-purple-600/70 dark:bg-purple-950/50 dark:text-purple-100 dark:hover:border-purple-400"
                >
                  Career at BTouch
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex items-center justify-center lg:col-span-5 lg:justify-end"
            >
              <img
                src={siteConfig.logoLight}
                alt="BTouch Logo"
                className="block max-h-[155px] w-full max-w-[280px] object-contain mix-blend-multiply sm:max-h-[185px] sm:max-w-[330px] lg:max-h-[205px] lg:w-[110%] lg:max-w-none lg:-mr-8 dark:hidden"
              />
              <img
                src={siteConfig.logoDark}
                alt="BTouch Logo"
                className="hidden max-h-[155px] w-full max-w-[280px] object-contain mix-blend-screen sm:max-h-[185px] sm:max-w-[330px] lg:max-h-[205px] lg:w-[110%] lg:max-w-none lg:-mr-8 dark:block"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Services & Products Cards Right Below */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:mt-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onOpenPage("services")}
            className="group flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/10 dark:border-purple-900/50 dark:bg-[#0D0B14] dark:hover:border-purple-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                  <Wrench className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 transition group-hover:translate-x-1 dark:text-purple-300">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>

              <h2
                className="mt-4 text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Services
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Software, CAD, KiCad, PCB Designing, Product Development, College Projects, Web
                Development, and 3D Printing.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenPage("products")}
            className="group flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/10 dark:border-purple-900/50 dark:bg-[#0D0B14] dark:hover:border-purple-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                  <Cpu className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 transition group-hover:translate-x-1 dark:text-purple-300">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>

              <h2
                className="mt-4 text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Products
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Prosthetic Hand, Prosthetic Leg, SPAR COBOT, Home Automation, and Rehabilitation.
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}