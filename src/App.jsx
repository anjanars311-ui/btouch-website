import { useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import VideoIntroSplash from "./components/VideoIntroSplash";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import AboutVision from "./sections/AboutVision";
import StoryTimeline from "./sections/StoryTimeline";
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
  const [showVideoIntro, setShowVideoIntro] = useState(true);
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
    const seoByPage = {
      home: {
        title:
          "BTouch | Bionic Prosthetic Arm, Collaborative Robotics (Cobot) & Custom PCB Engineering",
        description:
          "BTouch engineers lightweight myoelectric bionic prosthetic arms (Orin Care, Orin Plus, Orin Prime), prosthetic legs, smart wheelchairs, SPAR COBOT industrial robotic arms, and custom hardware services.",
      },
      services: {
        title:
          "Engineering Services | Software, CAD, KiCad PCB Design & 3D Printing (₹3.5/g) – BTouch",
        description:
          "Custom engineering services by BTouch: Web & IoT software development, 3D CAD modeling, KiCad PCB designing, 3D printing starting from ₹3.5 per gram, product development, and college projects.",
      },
      products: {
        title:
          "Products | Healthcare Prosthetics, SPAR COBOT Industrial Robots & Educational Kits – BTouch",
        description:
          "Explore BTouch Healthcare Products (Prosthetic Arm, Prosthetic Leg, Smart Wheelchair, Surgical & Dental Robots), Industrial Products (SPAR COBOT, Home Automation), and Educational Kits.",
      },
    };

    const currentSeo = seoByPage[currentPage] || seoByPage.home;
    document.title = currentSeo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", currentSeo.description);
  }, [currentPage]);

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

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
      {showVideoIntro && (
        <VideoIntroSplash onComplete={() => setShowVideoIntro(false)} />
      )}

      <AuthSignInModal
        user={user}
        onSignIn={setUser}
        onSignOut={() => setUser(null)}
        profileOpen={profileModalOpen}
        onCloseProfile={() => setProfileModalOpen(false)}
      />

      <div className="min-h-screen bg-white text-slate-950 transition-colors duration-300 dark:bg-[#07060B] dark:text-slate-50">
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
              <StoryTimeline />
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