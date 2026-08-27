"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LayoutGrid, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { Portrait } from "@/components/ui/Portrait";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";
import { socials } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";

export function Hero() {
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  const enter = (delay: number, extra?: { y?: number; scale?: number }) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: extra?.y ?? 22, scale: extra?.scale ?? 1 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.85, delay, ease: easeOutExpo },
        };

  return (
    <section id="top" className="relative overflow-x-clip scroll-mt-28 pt-24 pb-12 md:pt-40 md:pb-28">
      <div className="section-pad mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:gap-12">
        <div className="order-2 text-center md:order-1 md:text-start">
          <motion.p className="mb-3 text-sm text-white/70" {...enter(0.05)}>
            {t.hero.eyebrow}
          </motion.p>
          <motion.h1
            className="text-4xl font-semibold tracking-tight text-white sm:text-[2.6rem] md:text-4xl lg:text-5xl"
            {...enter(0.12)}
          >
            {t.hero.name}
          </motion.h1>
          <motion.span
            className="mt-4 inline-flex items-center rounded-full px-3 py-1 text-xs text-brand glass"
            {...enter(0.2)}
          >
            {t.hero.role}
          </motion.span>
          <div className="overflow-hidden">
            <motion.p
              className={`mx-auto mt-5 max-w-4xl font-semibold tracking-tight text-brand md:mx-0 ${
                locale === "ar"
                  ? "text-[1.65rem] leading-[1.35] sm:text-3xl lg:text-4xl"
                  : "text-2xl leading-[1.2] sm:text-4xl lg:text-5xl"
              }`}
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.28, ease: easeOutExpo }}
            >
              {t.hero.title}
            </motion.p>
          </div>
          <motion.p
            className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/85 md:mx-0 md:text-lg"
            {...enter(0.42)}
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div
            className="mt-6 flex justify-center gap-3 md:justify-start"
            {...enter(0.52)}
          >
            <Social href={socials.github} label="GitHub">
              <GitHubIcon />
            </Social>
            <Social href={socials.linkedin} label="LinkedIn">
              <LinkedInIcon />
            </Social>
            <Social href={socials.instagram} label="Instagram">
              <InstagramIcon />
            </Social>
            <Social href={socials.tiktok} label="TikTok">
              <TikTokIcon />
            </Social>
          </motion.div>
          <motion.div
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start"
            {...enter(0.62)}
          >
            <a href="#projects" className="btn-primary btn-invite gap-2 px-6 py-3.5 text-sm">
              <LayoutGrid size={16} />
              {t.hero.viewProjects}
            </a>
            <a href="#contact" className="btn-glass btn-invite btn-invite-late gap-2 px-6 py-3.5 text-sm">
              <MessageCircle size={16} />
              {t.hero.contact}
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative order-1 mx-auto w-full max-w-[210px] sm:max-w-[250px] md:order-2 md:max-w-sm lg:max-w-md lg:justify-self-end"
          {...enter(0.18, { y: 32, scale: 0.96 })}
        >
          <div className="floaty">
            <Portrait src="/portrait.png?v=blank" priority flipLocale />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="chrome grid h-11 w-11 place-items-center rounded-full text-white/75 transition hover:text-brand"
    >
      {children}
    </a>
  );
}
