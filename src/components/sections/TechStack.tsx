"use client";

import { Palette, Code, Globe, ListChecks, Wrench } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { stack } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";

const groups = [
  { key: "mobile" as const, items: stack.mobile, icon: Palette },
  { key: "backend" as const, items: stack.backend, icon: Code },
  { key: "databases" as const, items: stack.databases, icon: Globe },
  { key: "architecture" as const, items: stack.architecture, icon: ListChecks },
  { key: "tools" as const, items: stack.tools, icon: Wrench },
];

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader
        title={t.stack.title}
        description={t.stack.description}
      />
      <Reveal>
        <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.03]">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <div
                key={group.key}
                className={`grid gap-4 px-5 py-6 transition duration-300 hover:bg-brand/[0.06] sm:grid-cols-[12.5rem_1fr] sm:items-center sm:gap-8 sm:px-8 ${
                  index < groups.length - 1 ? "border-b border-white/8" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand/25 bg-brand/10 text-brand">
                    <Icon size={16} />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-white">
                    {t.stack.groups[group.key]}
                  </h3>
                </div>
                <ul className="flex flex-wrap items-center gap-2.5">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="skill-chip"
                      style={{ animationDelay: `${(index * 3 + itemIndex) * 0.18}s` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
