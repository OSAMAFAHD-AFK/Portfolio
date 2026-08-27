"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, Lock, PenLine } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PlayStoreIcon } from "@/components/ui/SocialIcons";
import { getProject } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { easeOutExpo } from "@/lib/motion";

export default function ProjectDetailsPage() {
  const params = useParams<{ id: string }>();
  const { t, locale } = useLanguage();
  const project = getProject(params.id);

  if (!project) {
    notFound();
    return null;
  }

  const isSystem = project.kind === "backend";
  const status =
    project.status ??
    (isSystem ? "private" : project.playStore && project.playStore !== "#" ? "live" : "progress");
  const reduce = useReducedMotion();
  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: easeOutExpo },
        };

  return (
    <SiteShell>
      <article className="section-pad mx-auto max-w-6xl pb-20 pt-28">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-white/50 transition hover:text-brand"
        >
          <ArrowRight size={16} className="ltr:rotate-180" />
          {t.common.backToWork}
        </Link>

        <div
          className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12"
          dir="ltr"
        >
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0c10] lg:sticky lg:top-28 lg:aspect-[3/4]"
            {...rise(0)}
          >
            <Image
              src={project.image}
              alt={project.name.en}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_18%]"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-black/20" />
          </motion.div>

          <motion.div dir={locale === "ar" ? "rtl" : "ltr"} {...rise(0.12)}>
            <p className="text-[11px] tracking-[0.18em] text-brand uppercase">
              {isSystem ? t.common.backend : t.common.mobile}
            </p>
            <h1 className="mt-2 text-2xl font-semibold leading-snug text-white md:text-4xl">
              {project.name[locale]}
            </h1>
            <p className="mt-4 text-base leading-8 text-white/60">{project.summary[locale]}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs text-brand"
                >
                  {tag}
                </span>
              ))}
            </div>

            <section className="chrome mt-8 rounded-[1.75rem] p-6 md:p-8">
              <h2 className="text-lg font-semibold text-white">{t.common.howIBuilt}</h2>
              <p className="mt-4 text-base leading-8 text-white/70">{project.story.work[locale]}</p>
            </section>

            <section className="mt-6">
              <h2 className="text-lg font-semibold text-white">{t.common.theResult}</h2>
              <ul className="mt-4 space-y-3">
                {project.story.results[locale].map((item) => (
                  <li
                    key={item}
                    className="chrome rounded-2xl px-5 py-4 text-sm leading-7 text-white/70"
                  >
                    <span className="me-2 text-brand">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-8">
              {status === "live" ? (
                <a
                  href={project.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex gap-2 px-6 py-3 text-sm"
                >
                  <PlayStoreIcon size={16} />
                  {t.common.playStore}
                </a>
              ) : status === "private" ? (
                <span className="btn-private inline-flex gap-2 px-6 py-3 text-sm">
                  <Lock size={16} />
                  {t.common.privateWork}
                </span>
              ) : status === "planning" ? (
                <span className="btn-planning inline-flex gap-2 px-6 py-3 text-sm">
                  <PenLine size={16} />
                  {t.common.inPlanning}
                </span>
              ) : (
                <span className="btn-progress inline-flex gap-2 px-6 py-3 text-sm">
                  <Clock size={16} />
                  {t.common.inProgress}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </article>
    </SiteShell>
  );
}
