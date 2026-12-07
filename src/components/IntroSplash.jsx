import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "../data/btouchData";

gsap.registerPlugin(useGSAP);

export default function IntroSplash({ onComplete }) {
  const splashRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  const logoSrc = siteConfig.logoDark || siteConfig.logoLight;

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      if (!imgFailed) {
        // Upper-left round and lower-right round of your real logo glide in and join cleanly
        tl.fromTo(
          ".logo-half-tl",
          { x: -95, y: -65, opacity: 0, scale: 0.9 },
          { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }
        )
          .fromTo(
            ".logo-half-br",
            { x: 95, y: 65, opacity: 0, scale: 0.9 },
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
            "<"
          )
          .fromTo(
            ".logo-full-seam",
            { opacity: 0 },
            { opacity: 1, duration: 0.25, ease: "power1.out" },
            "-=0.1"
          )
          .to(
            ".logo-join-wrap",
            { scale: 1.05, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out" },
            "-=0.15"
          );
      } else {
        tl.fromTo(
          ".logo-full-seam",
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "power3.out" }
        );
      }

      // Vibrant "BTouch" wordmark reveal below the logo
      tl.fromTo(
        ".splash-wordmark",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.25"
      )
        .fromTo(
          ".splash-sub",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
          "-=0.25"
        )
        // Smooth upward curtain transition into the website
        .to(
          splashRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
          },
          "+=0.5"
        );
    },
    { scope: splashRef, dependencies: [imgFailed] }
  );

  return (
    <div
      ref={splashRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#050A12] via-[#0A182B] to-[#072B3A] text-white"
    >
      {/* Subtle Gradient Glow Behind Logo */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-sky-500/20 via-emerald-400/15 to-transparent blur-3xl" />

      {/* Real Logo Joining Animation */}
      <div className="logo-join-wrap relative h-36 w-36 overflow-hidden rounded-3xl sm:h-40 sm:w-40">
        {!imgFailed ? (
          <>
            {/* Top-left half (upper-left ring & wave) */}
            <img
              src={logoSrc}
              alt="BTouch Logo"
              onError={() => setImgFailed(true)}
              style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              className="logo-half-tl absolute inset-0 h-full w-full object-contain"
            />

            {/* Bottom-right half (lower-right ring & wave) */}
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              className="logo-half-br absolute inset-0 h-full w-full object-contain"
            />

            {/* Unified full logo image once joined so there is zero split seam */}
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              className="logo-full-seam pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0"
            />
          </>
        ) : (
          <div className="logo-full-seam flex h-full w-full items-center justify-center rounded-2xl border border-sky-400/30 bg-slate-900/80 text-xs font-semibold text-sky-300">
            public{logoSrc}
          </div>
        )}
      </div>

      {/* Vibrant Display Wordmark Below Logo */}
      <h1
        className="splash-wordmark mt-5 bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.35)] sm:text-5xl"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        BTouch
      </h1>

      <p
        className="splash-sub mt-2 text-xs font-semibold tracking-[0.25em] text-sky-300/85 uppercase"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        Bionic Prosthetics & Smart Mobility
      </p>
    </div>
  );
}