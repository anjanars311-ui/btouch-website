import { useState } from "react";

export default function BackgroundVideo({
  darkSrc = "/assets/bg-video.mp4",
  lightSrc = "/assets/bg-video-light.mp4",
}) {
  const [lightFailed, setLightFailed] = useState(false);
  const [darkFailed, setDarkFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white transition-colors duration-300 dark:bg-[#05030A]"
    >
      {/* Bright Mode Video (Original black hardware on pure white studio background) */}
      {!lightFailed && (
        <video
          src={lightSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setLightFailed(true)}
          className="block h-full w-full scale-[1.03] object-cover object-center dark:hidden"
        />
      )}

      {/* Dark Mode Video (Original black hardware on black background) */}
      {!darkFailed && (
        <video
          src={darkSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setDarkFailed(true)}
          className="hidden h-full w-full scale-[1.03] object-cover object-center dark:block"
        />
      )}

      {/* Subtle Scrim: soft light wash in Bright Mode, subtle vignette in Dark Mode */}
      <div className="absolute inset-0 bg-white/20 transition-colors duration-300 dark:bg-gradient-to-b dark:from-black/45 dark:via-black/25 dark:to-black/55" />
    </div>
  );
}