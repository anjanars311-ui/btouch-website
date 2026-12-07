import { siteConfig } from "../data/btouchData";

export default function Footer({ onNavigate }) {
  const handleLink = (e, page, sectionId) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, sectionId);
    }
  };

  return (
    <footer className="border-t border-purple-200/70 bg-white py-12 dark:border-purple-900/40 dark:bg-[#07060B]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 md:flex-row md:items-start md:text-left lg:px-8">
        {/* Logo -> BTouch -> Tagline */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={siteConfig.logoLight}
            alt={siteConfig.brandName}
            className="block h-10 w-auto object-contain mix-blend-multiply dark:hidden"
          />
          <img
            src={siteConfig.logoDark}
            alt={siteConfig.brandName}
            className="hidden h-10 w-auto object-contain mix-blend-screen dark:block"
          />
          <p
            className="mt-2.5 text-lg font-extrabold text-slate-950 dark:text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {siteConfig.brandName}
          </p>
          <p className="mt-1 max-w-xs text-sm text-slate-600 dark:text-slate-400">
            {siteConfig.tagline}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <p className="text-xs font-bold tracking-widest text-purple-700 uppercase dark:text-purple-400">
            Quick Links
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 md:justify-start dark:text-slate-400">
            <a
              href="#about"
              onClick={(e) => handleLink(e, "home", "about")}
              className="transition hover:text-purple-700 dark:hover:text-purple-300"
            >
              About
            </a>
            <a
              href="#story"
              onClick={(e) => handleLink(e, "home", "story")}
              className="transition hover:text-purple-700 dark:hover:text-purple-300"
            >
              Our Story
            </a>
            <a
              href="#products"
              onClick={(e) => handleLink(e, "products")}
              className="transition hover:text-purple-700 dark:hover:text-purple-300"
            >
              Products
            </a>
            <a
              href="#careers"
              onClick={(e) => handleLink(e, "home", "careers")}
              className="transition hover:text-purple-700 dark:hover:text-purple-300"
            >
              Career at BTouch
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLink(e, "home", "contact")}
              className="transition hover:text-purple-700 dark:hover:text-purple-300"
            >
              Contact
            </a>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}