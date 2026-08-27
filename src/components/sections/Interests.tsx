"use client";

import { Palette, Briefcase, Users } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";

const items = [
  { key: "design" as const, icon: Palette },
  { key: "apps" as const, icon: Briefcase },
  { key: "systems" as const, icon: Users },
];

export function Interests() {
  const { t } = useLanguage();

  return (
    <section className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader title={t.interests.title} />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.key} delay={index * 0.16}>
              <article className="chrome h-full rounded-[1.6rem] p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {t.interests.items[item.key].title}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-white/60">
                  {t.interests.items[item.key].body}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
