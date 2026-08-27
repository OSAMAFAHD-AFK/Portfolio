"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/lib/language";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import { socials } from "@/lib/data";
import { BrandMark } from "@/components/ui/BrandMark";

const links = [
  { href: "/#top", key: "home" as const },
  { href: "/#projects", key: "projects" as const },
  { href: "/#skills", key: "skills" as const },
  { href: "/#about", key: "about" as const },
  { href: "/#testimonials", key: "testimonials" as const },
  { href: "/#contact", key: "contact" as const },
];

const socialItems = [
  { href: socials.whatsapp, label: "WhatsApp", icon: WhatsAppIcon },
  { href: socials.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: socials.github, label: "GitHub", icon: GitHubIcon },
  { href: socials.instagram, label: "Instagram", icon: InstagramIcon },
  { href: socials.tiktok, label: "TikTok", icon: TikTokIcon },
];

export function Footer() {
  const { t, locale } = useLanguage();
  const reduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const fade = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <footer className="relative mt-6 overflow-hidden pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(23,188,130,0.12),transparent_70%)]" />

      <motion.div
        {...fade}
        className="section-pad relative mx-auto max-w-6xl pt-12 md:pt-16"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="max-w-sm shrink-0">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <BrandMark className="h-10 w-10" />
              <span>
                <span className="block text-sm font-semibold text-white">{t.hero.name}</span>
                <span className="block text-[11px] text-white/40">
                  {t.hero.role}
                </span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-7 text-white/50">{t.footer.tagline}</p>
          </div>

          <div className="min-w-0 flex-1">
            <p className="mb-3 text-[11px] font-medium tracking-[0.22em] text-white/35 uppercase">
              {t.footer.explore}
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-brand"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <p className="mb-3 text-[11px] font-medium tracking-[0.22em] text-white/35 uppercase">
              {t.footer.social}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={reduceMotion ? undefined : { y: -3 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  className="chrome grid h-11 w-11 place-items-center rounded-full text-white/75 transition hover:text-brand"
                >
                  <item.icon />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-8 border-t border-white/8 pt-5 text-sm text-white/40">
          <p className="text-center">
            © {year} · {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
            className="group mx-auto mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-white/55 transition hover:bg-white/5 hover:text-white sm:absolute sm:top-5 sm:end-0 sm:mt-0"
          >
            {t.footer.backTop}
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/15 text-brand transition group-hover:-translate-y-0.5">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
