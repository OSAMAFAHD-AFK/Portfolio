"use client";

const lines = [
  { method: "POST", path: "/orders", status: "201" },
  { method: "GET", path: "/users", status: "200" },
  { method: "POST", path: "/notify", status: "OK" },
  { method: "GET", path: "/payments", status: "200" },
];

export function BackendMockup() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0b1110] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ms-1 text-[10px] text-white/40">ASP.NET Core</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2">
        {lines.map((line) => (
          <div
            key={line.path}
            className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.04] px-2.5 py-2 font-mono text-[10px] sm:text-[11px]"
          >
            <span className="font-semibold text-brand">{line.method}</span>
            <span className="min-w-0 flex-1 truncate text-white/65">{line.path}</span>
            <span className="text-white/35">{line.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
