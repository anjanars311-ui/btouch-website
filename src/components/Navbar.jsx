import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { siteConfig } from "../data/btouchData";

export default function Navbar({
  currentPage,
  onNavigate,
  darkMode,
  onToggleDarkMode,
  user,
  onOpenProfile,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page, sectionId = null) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-purple-200/70 bg-white/90 backdrop-blur-md dark:border-purple-900/40 dark:bg-[#07060B]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Slightly Smaller Logo + BTouch Company Name */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex shrink-0 items-center gap-2.5 text-left"
        >
          <img
            src={siteConfig.logoLight}
            alt={siteConfig.brandName}
            className="block h-7 w-auto object-contain mix-blend-multiply sm:h-8 dark:hidden"
          />
          <img
            src={siteConfig.logoDark}
            alt={siteConfig.brandName}
            className="hidden h-7 w-auto object-contain mix-blend-screen sm:h-8 dark:block"
          />
          <span
            className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {siteConfig.brandName}
          </span>
        </button>

        {/* Center: Desktop Navigation */}
        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-semibold md:flex">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className={`transition ${
              currentPage === "home"
                ? "text-purple-700 dark:text-purple-300"
                : "text-slate-700 hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("home", "about")}
            className="text-slate-700 transition hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("home", "story")}
            className="text-slate-700 transition hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("services")}
            className={`transition ${
              currentPage === "services"
                ? "text-purple-700 dark:text-purple-300"
                : "text-slate-700 hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
            }`}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("products")}
            className={`transition ${
              currentPage === "products"
                ? "text-purple-700 dark:text-purple-300"
                : "text-slate-700 hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("home", "careers")}
            className="text-slate-700 transition hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
          >
            Career at BTouch
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("home", "contact")}
            className="text-slate-700 transition hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300"
          >
            Contact
          </button>
        </nav>

        {/* Right: Profile/Enquiries + Theme Toggle + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2">
          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="hidden rounded-full border border-purple-300 bg-purple-50/70 px-3 py-1.5 text-xs font-semibold text-purple-800 transition hover:border-purple-500 hover:bg-purple-100 sm:inline-flex dark:border-purple-800/70 dark:bg-[#160F29] dark:text-purple-200 dark:hover:border-purple-500"
            >
              {user ? `Hi, ${user.name}` : "My Enquiries"}
            </button>
          )}
          {onToggleDarkMode && (
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 bg-purple-50/60 text-purple-800 transition hover:border-purple-500 dark:border-purple-800/70 dark:bg-purple-950/50 dark:text-purple-200"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-200 text-slate-800 md:hidden dark:border-purple-800/70 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="border-t border-purple-200/70 bg-white px-4 py-4 md:hidden dark:border-purple-900/40 dark:bg-[#07060B]">
          <div className="flex flex-col space-y-3 text-sm font-semibold">
            <button
              type="button"
              onClick={() => handleNavClick("home")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("home", "about")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("home", "story")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("services")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("products")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("home", "careers")}
              className="py-1 text-left text-purple-700 dark:text-purple-300"
            >
              Career at BTouch
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("home", "contact")}
              className="py-1 text-left text-slate-800 dark:text-slate-200"
            >
              Contact
            </button>
            {onOpenProfile && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenProfile();
                }}
                className="mt-1 rounded-xl border border-purple-300 bg-purple-50/70 px-4 py-2.5 text-left text-xs font-semibold text-purple-800 dark:border-purple-800/70 dark:bg-[#160F29] dark:text-purple-200"
              >
                {user ? `Profile & Enquiries (${user.name})` : "Sign In / My Enquiries"}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}