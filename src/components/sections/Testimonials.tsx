"use client";

import { Quote } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { testimonials } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";
import { HRail, HRailItem } from "@/components/ui/HRail";

export function Testimonials() {
  const { t, locale } = useLanguage();

  return (
    <section id="testimonials" className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader
        title={t.testimonials.title}
        description={t.testimonials.description}
      />
      <Reveal>
        <HRail auto slow>
          {testimonials.map((item) => (
            <HRailItem key={item.id} wide>
              <article className="chrome flex h-full flex-col rounded-[1.6rem] p-5 sm:p-6">
                <Quote size={22} className="mb-4 text-brand/80" />
                <p className="flex-1 text-sm leading-7 text-white/75 md:text-[15px]">
                  {item.quote[locale]}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{item.name[locale]}</span>
                    <span className="block text-xs text-white/45">{item.role[locale]}</span>
                  </span>
                </div>
              </article>
            </HRailItem>
          ))}
        </HRail>
      </Reveal>
    </section>
  );
}
