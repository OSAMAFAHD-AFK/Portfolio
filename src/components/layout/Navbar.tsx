"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language";
import { BrandMark } from "@/components/ui/BrandMark";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { whatsapp } from "@/lib/data";

const links = [
  { href: "/#top", id: "top", key: "home" as const },
  { href: "/#projects", id: "projects", key: "projects" as const },
  { href: "/#skills", id: "skills", key: "skills" as const },
  { href: "/#about", id: "about", key: "about" as const },
  { href: "/#testimonials", id: "testimonials", key: "testimonials" as const },
  { href: "/#contact", id: "contact", key: "contact" as const },
];

function useActiveId() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/projects")) {
      setActive("projects");
      return;
    }

    const ids = links.map((link) => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (ids.includes(hash)) setActive(hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === "reload";
    if (isReload) {
      history.scrollRestoration = "manual";
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      window.scrollTo(0, 0);
    } else {
      const hash = window.location.hash.replace("#", "");
      if (hash && ids.includes(hash)) {
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
        }, 120);
      }
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, [pathname]);

  return active;
}

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 34 };

  function goToSection(id: string) {
    setOpen(false);
    document.body.style.overflow = "";

    const scroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${id}`);
        return;
      }
      window.location.assign(`/#${id}`);
    };

    window.setTimeout(scroll, 80);
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 md:px-6">
      <motion.nav
        initial={reduceMotion ? false : { y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`chrome mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.4rem] px-3 transition-all duration-500 md:rounded-full md:px-4 ${
          scrolled || open ? "py-2 shadow-[0_16px_50px_rgba(0,0,0,0.45)]" : "py-2.5 md:py-2"
        }`}
      >
        <Link href="/" className="group flex min-w-0 items-center gap-2.5">
          <BrandMark className="h-9 w-9" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-white">
              {t.hero.name}
            </span>
            <span className="hidden text-[10px] tracking-[0.16em] text-white/40 uppercase sm:block">
              {t.hero.role}
            </span>
          </span>
        </Link>

        <div className="relative hidden items-center rounded-full bg-black/30 p-1 lg:flex">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  goToSection(link.id);
                }}
                className={`relative z-10 whitespace-nowrap px-2.5 py-1.5 text-[12px] transition-colors xl:px-3.5 xl:text-[13px] ${
                  isActive ? "text-[#04150e]" : "text-white/55 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={spring}
                  />
                ) : null}
                <span className="relative">{t.nav[link.key]}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="relative flex rounded-full bg-black/30 p-1 text-[11px] font-semibold tracking-wide">
            {(["ar", "en"] as const).map((code) => {
              const on = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`relative z-10 min-w-[2.1rem] rounded-full px-2.5 py-1.5 transition-colors ${
                    on ? "text-[#04150e]" : "text-white/55 hover:text-white"
                  }`}
                >
                  {on ? (
                    <motion.span
                      layoutId="lang-pill"
                      className="absolute inset-0 rounded-full bg-brand"
                      transition={spring}
                    />
                  ) : null}
                  <span className="relative">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/8 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <motion.span
              key={open ? "close" : "open"}
              initial={reduceMotion ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid place-items-center"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </motion.span>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[6px] lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={reduceMotion ? false : { x: locale === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "-100%" : "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 380, damping: 36 }
              }
              className="fixed inset-y-0 end-0 z-50 flex w-[min(86vw,22rem)] flex-col overflow-hidden border-s border-brand/25 bg-[#07110d] lg:hidden"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(23,188,130,0.22),transparent_70%)]" />
              <div className="absolute inset-y-0 start-0 w-px bg-gradient-to-b from-brand via-brand/50 to-transparent" />

              <div className="relative mb-5 flex items-center justify-between gap-3 px-4 pt-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <BrandMark className="h-10 w-10" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white">
                      {t.hero.name}
                    </span>
                    <span className="block text-[11px] text-brand">
                      {t.hero.title}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white transition hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="relative flex flex-1 flex-col gap-1.5 px-3">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, x: locale === "ar" ? -18 : 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        goToSection(link.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition ${
                        active === link.id
                          ? "bg-brand text-[#04150e] shadow-[0_8px_24px_rgba(23,188,130,0.28)]"
                          : "text-white/80 hover:bg-brand/10 hover:text-white"
                      }`}
                    >
                      {t.nav[link.key]}
                      {active === link.id ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#04150e]" />
                      ) : null}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.35 }}
                className="btn-primary relative mx-3 mb-5 mt-4 gap-2 py-3.5 text-sm"
                onClick={() => setOpen(false)}
              >
                <WhatsAppIcon size={16} />
                {t.contact.direct}
              </motion.a>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
