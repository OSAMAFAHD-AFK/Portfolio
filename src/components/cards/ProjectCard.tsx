"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Lock, PenLine, NotebookText } from "lucide-react";
import { PlayStoreIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/lib/language";
import type { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  const { t, locale } = useLanguage();
  const isSystem = project.kind === "backend";
  const status =
    project.status ??
    (isSystem ? "private" : project.playStore && project.playStore !== "#" ? "live" : "progress");

  return (
    <article className="group flex h-full flex-col overflow-visible rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition duration-300 hover:border-brand/40 hover:shadow-[0_0_0_1px_rgba(23,188,130,0.28),0_16px_40px_rgba(0,0,0,0.4)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-[#0a0c10]">
        <Image
          src={project.image}
          alt={project.name.en}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover object-[center_12%] transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-black/10" />
        <span className="absolute top-3 start-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] text-brand backdrop-blur-md">
          {isSystem ? t.common.backend : t.common.mobile}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-5 text-white sm:min-h-[3rem] sm:text-base sm:leading-6">
          {project.name[locale]}
        </h3>
        <div className="mt-2.5 hidden flex-wrap gap-1.5 md:flex">
          {project.stack.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-2.5 line-clamp-2 text-[12px] leading-5 text-white/55">
          {project.summary[locale]}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-4 md:flex-row md:items-stretch">
          <Link
            href={`/projects/${project.id}`}
            className="btn-glass flex w-full flex-1 gap-1.5 px-2 py-2 text-[11px] font-medium"
          >
            <NotebookText size={13} />
            {t.common.projectDetails}
          </Link>
          {status === "private" ? (
            <span className="btn-private flex w-full flex-1 gap-1.5 px-2 py-2 text-[11px] font-medium">
              <Lock size={13} />
              {t.common.privateWork}
            </span>
          ) : status === "live" ? (
            <a
              href={project.playStore}
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex w-full flex-1 gap-1.5 px-2 py-2 text-[11px] font-medium"
            >
              <PlayStoreIcon size={13} />
              {t.common.playStore}
            </a>
          ) : status === "planning" ? (
            <span className="btn-planning flex w-full flex-1 gap-1.5 px-2 py-2 text-[11px] font-medium">
              <PenLine size={13} />
              {t.common.inPlanning}
            </span>
          ) : (
            <span className="btn-progress flex w-full flex-1 gap-1.5 px-2 py-2 text-[11px] font-medium">
              <Clock size={13} />
              {t.common.inProgress}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
