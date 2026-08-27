"use client";

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#05070a]" />
      <div className="ambient-orb -top-16 end-[-8%] h-[520px] w-[520px] bg-[rgba(23,188,130,0.38)]" />
      <div className="ambient-orb top-[28%] start-[-14%] h-[460px] w-[460px] bg-[rgba(40,160,210,0.18)]" />
      <div className="ambient-orb end-[12%] bottom-[-8%] h-[420px] w-[420px] bg-[rgba(23,188,130,0.22)]" />
      <div className="ambient-orb top-[58%] start-[35%] h-[240px] w-[240px] bg-[rgba(255,255,255,0.06)]" />
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 85%)",
        }}
      />
    </div>
  );
}
