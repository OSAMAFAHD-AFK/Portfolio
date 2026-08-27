"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/lib/language";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import { socials, whatsapp } from "@/lib/data";
import { Reveal, SectionHeader } from "@/components/ui/SectionHeader";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-pad mx-auto max-w-6xl scroll-mt-28 py-16 md:py-24">
      <SectionHeader
        title={t.contact.title}
        description={t.contact.description}
      />
      <Reveal className="mx-auto max-w-xl">
        <div className="glow-frame glass rounded-[1.6rem] p-6 text-center sm:p-8">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand">
            <WhatsAppIcon size={26} />
          </div>
          <p className="text-sm text-white/50">{t.contact.phoneLabel}</p>
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-2xl font-semibold tracking-wide text-white sm:text-3xl"
            dir="ltr"
          >
            {whatsapp.display}
          </a>
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="btn-primary btn-invite mt-6 w-full gap-2 px-5 py-3.5 text-sm sm:w-auto sm:px-8"
          >
            <WhatsAppIcon size={16} />
            {t.contact.direct}
          </a>
          <div className="mt-8 flex justify-center gap-3">
            <Social href={socials.linkedin} label="LinkedIn">
              <LinkedInIcon />
            </Social>
            <Social href={socials.github} label="GitHub">
              <GitHubIcon />
            </Social>
            <Social href={socials.instagram} label="Instagram">
              <InstagramIcon />
            </Social>
            <Social href={socials.tiktok} label="TikTok">
              <TikTokIcon />
            </Social>
          </div>
        </div>
      </Reveal>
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
      className="glass glow-frame grid h-11 w-11 place-items-center rounded-xl text-white transition hover:text-brand"
    >
      {children}
    </a>
  );
}
