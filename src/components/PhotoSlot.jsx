import { useState } from "react";
import { ImagePlus } from "lucide-react";

export default function PhotoSlot({
  src,
  alt,
  label,
  aspectClass = "aspect-[4/3]",
  className = "",
  imgClassName = "object-cover",
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/70 ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={`h-full w-full transition-transform duration-500 ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-slate-300/80 p-6 text-center dark:border-slate-700/80">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <ImagePlus className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {alt}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            Drop file at: public{src}
          </p>
        </div>
      )}
    </div>
  );
}