import { useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import BackgroundVideo from "./components/BackgroundVideo";
import Hero from "./sections/Hero";
import AboutVision from "./sections/AboutVision";
import Careers from "./sections/Careers";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import ServicesPage from "./pages/ServicesPage";
import ProductsPage from "./pages/ProductsPage";
import AuthSignInModal, { USER_PROFILE_KEY } from "./components/AuthSignInModal";

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.16, ease: "easeIn" },
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      return JSON.parse(localStorage.getItem(USER_PROFILE_KEY) || "null");
    } catch {
      return null;
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const savedTheme = localStorage.getItem("btouch-theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("btouch-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("btouch-theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    document.title = "BTouch";
  }, [currentPage]);

  const handleToggleDarkMode = () => setDarkMode((prev) => !prev);

  const handleNavigate = (page, sectionId = null) => {
    if (page === currentPage && page === "home") {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    setCurrentPage(page);

    if (page === "home" && sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 280);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Full-Site Fixed Background Video */}
      <BackgroundVideo src="/assets/bg-video.mp4" />

      <AuthSignInModal
        user={user}
        onSignIn={setUser}
        onSignOut={() => setUser(null)}
        profileOpen={profileModalOpen}
        onCloseProfile={() => setProfileModalOpen(false)}
      />

      <div className="relative z-10 min-h-screen bg-transparent text-slate-950 transition-colors duration-300 dark:text-slate-50">
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          user={user}
          onOpenProfile={() => setProfileModalOpen(true)}
        />

        <AnimatePresence mode="wait">
          {currentPage === "services" && (
            <motion.div
              key="services-page"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ServicesPage onBack={() => handleNavigate("home")} user={user} />
            </motion.div>
          )}

          {currentPage === "products" && (
            <motion.div
              key="products-page"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ProductsPage onBack={() => handleNavigate("home")} user={user} />
            </motion.div>
          )}

          {currentPage === "home" && (
            <motion.main
              key="home-page"
              variants={pageTransition}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Hero
                onOpenPage={(page) => handleNavigate(page)}
                onScrollToCareers={() => handleNavigate("home", "careers")}
              />
              <AboutVision />
              <Careers user={user} />
              <Contact />
            </motion.main>
          )}
        </AnimatePresence>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}