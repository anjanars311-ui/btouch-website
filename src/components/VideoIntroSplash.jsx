import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

export default function VideoIntroSplash({ onComplete }) {
  const videoRef = useRef(null);
  const [needsTapForAudio, setNeedsTapForAudio] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const finishIntro = () => {
    if (fadingOut) return;
    setFadingOut(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 450);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video
      .play()
      .then(() => {
        setNeedsTapForAudio(false);
      })
      .catch(() => {
        video.muted = true;
        setNeedsTapForAudio(true);
        video.play().catch(() => finishIntro());
      });

    const safetyTimer = setTimeout(() => {
      finishIntro();
    }, 9000);

    return () => clearTimeout(safetyTimer);
  }, []);

  const handleScreenTap = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      video.muted = false;
      setNeedsTapForAudio(false);
    }
  };

  return (
    <div
      onClick={handleScreenTap}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#07060B] transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src="/assets/video/logo-intro.mp4"
        playsInline
        preload="auto"
        onEnded={finishIntro}
        onError={finishIntro}
        className="h-full w-full max-w-4xl object-contain px-6"
      />

      {needsTapForAudio && (
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-black/70 px-4 py-1.5 text-xs font-medium text-purple-200 backdrop-blur-md">
            <Volume2 className="h-3.5 w-3.5 text-purple-400" />
            Tap anywhere for sound
          </span>
        </div>
      )}
    </div>
  );
}