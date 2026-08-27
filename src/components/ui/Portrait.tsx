"use client";

export function Portrait({
  className = "",
  priority = false,
  flip = false,
  flipLocale = false,
  flipEnDesktop = false,
  flipAt = "md",
  src = "/portrait.png",
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  flip?: boolean;
  flipLocale?: boolean;
  flipEnDesktop?: boolean;
  flipAt?: "md" | "lg";
  src?: string;
}) {
  const localeFlip = flipAt === "lg" ? "rtl:lg:-scale-x-100" : "rtl:md:-scale-x-100";
  const enDesktopFlip = flipAt === "lg" ? "ltr:lg:-scale-x-100" : "ltr:md:-scale-x-100";

  return (
    <div className={`relative ${className}`}>
      <span className="absolute inset-x-[10%] top-[22%] bottom-[8%] rounded-full bg-brand/30 blur-3xl" />
      <div className="relative aspect-square">
        <img
          src={src}
          alt="Your photo"
          width={500}
          height={500}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`relative z-[1] h-full w-full object-contain object-center drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-500 ${
            flip ? "-scale-x-100" : ""
          } ${flipLocale ? localeFlip : ""} ${flipEnDesktop ? enDesktopFlip : ""}`}
        />
      </div>
    </div>
  );
}
