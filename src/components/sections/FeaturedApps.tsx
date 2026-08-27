"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language";
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";
import { HRail, HRailItem } from "@/components/ui/HRail";

export function FeaturedApps({ preview = false }: { preview?: boolean }) {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader
        title={t.featured.title}
        description={t.featured.description}
      />

      {preview ? (
        <HRail auto slow loop={false}>
          {projects.map((project, index) => (
            <HRailItem key={project.id}>
              <Reveal delay={index * 0.14} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </HRailItem>
          ))}
        </HRail>
      ) : (
        <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-3 md:gap-4">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.12} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}

      {preview ? (
        <Reveal>
          <div className="mt-8 flex justify-center">
            <Link href="/projects" className="btn-primary px-6 py-3 text-sm">
              {t.common.showMore}
            </Link>
          </div>
        </Reveal>
      ) : null}
    </section>
  );
}
