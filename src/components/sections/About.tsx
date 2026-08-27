"use client";

import { useLanguage } from "@/lib/language";
import { stats } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";
import { Portrait } from "@/components/ui/Portrait";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader title={t.about.title} description={t.about.lead} />
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <div className="mx-auto max-w-sm lg:max-w-none">
            <Portrait src="/portrait.png?v=blank" sizes="(max-width: 1024px) 80vw, 380px" flipEnDesktop />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <div className="chrome rounded-[2rem] p-6 md:p-8">
              <p className="text-base leading-8 text-white/70 md:text-lg">{t.about.body}</p>
              <p className="mt-5 text-base leading-8 text-white/70 md:text-lg">{t.about.body2}</p>
            </div>
          </Reveal>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {stats.map((stat, index) => (
              <Reveal key={stat.key} delay={0.12 + index * 0.12}>
                <div className="chrome rounded-[1.5rem] p-5">
                  <p className="text-3xl font-semibold text-brand md:text-4xl">
                    <span dir="ltr">{stat.value}</span>
                  </p>
                  <p className="mt-2 text-xs tracking-wide text-white/55">
                    {t.about.stats[stat.key]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
