import { siteConfig } from "../data/btouchData";

export default function Footer({ onNavigate, onScrollToSection }) {
  const scrollToTop = () => {
    if (onNavigate) onNavigate("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    if (onScrollToSection) {
      onScrollToSection(targetId);
    } else if (onNavigate) {
      onNavigate("home", targetId);
    }
  };

  return (
    <footer className="liquid-mirror-bar border-t border-white/50 py-7 sm:py-12 dark:border-purple-500/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Mobile Footer: Left = BTouch & Quote, Right = Quick Links */}
        <div className="flex flex-row items-start justify-between gap-4 sm:hidden">
          <div className="max-w-[58%]">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-left text-base font-extrabold tracking-tight text-slate-950 transition hover:text-purple-700 dark:text-white dark:hover:text-purple-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              BTouch
            </button>
            <p className="mt-1 text-xs leading-snug text-slate-700 dark:text-slate-300">
              “Where Technology Meets Human Touch”
            </p>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-bold tracking-wider text-purple-800 uppercase dark:text-purple-300">
              Quick Links
            </p>
            <ul className="mt-1.5 space-y-1 text-xs font-medium text-slate-800 dark:text-slate-200">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, "about")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("services")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("products")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Products
                </button>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "contact")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 border-t border-purple-200/50 pt-3 text-center text-[11px] text-slate-600 sm:hidden dark:border-purple-800/40 dark:text-slate-400">
          © {new Date().getFullYear()} BTouch. All rights reserved.
        </div>

        {/* Desktop Footer (Unchanged Multi-Column Layout) */}
        <div className="hidden gap-8 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-xl font-extrabold tracking-tight text-slate-950 transition hover:text-purple-700 dark:text-white dark:hover:text-purple-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              BTouch
            </button>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              “Where Technology Meets Human Touch” — Bionic prosthetics, assistive robotics, CAD,
              3D printing, PCB design, software, AI agents, and academic mentorship.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-purple-800 uppercase dark:text-purple-300">
              Quick Links
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, "about")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  About & Vision
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("services")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("products")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Products
                </button>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "contact")}
                  className="transition hover:text-purple-700 dark:hover:text-purple-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-purple-800 uppercase dark:text-purple-300">
              Connect
            </p>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              btouchind@gmail.com
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">+91 78922 49025</p>
          </div>
        </div>

        <div className="mt-10 hidden flex-col items-center justify-between gap-4 border-t border-purple-200/50 pt-6 text-xs text-slate-600 sm:flex sm:flex-row dark:border-purple-800/40 dark:text-slate-400">
          <p>© {new Date().getFullYear()} BTouch. All rights reserved.</p>
          <p>Precision Engineering for Everyday Impact</p>
        </div>
      </div>
    </footer>
  );
}