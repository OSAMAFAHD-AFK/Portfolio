"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { FeaturedApps } from "@/components/sections/FeaturedApps";
import { useLanguage } from "@/lib/language";

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <SiteShell>
      <div className="section-pad mx-auto max-w-6xl pt-28">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-white/50 transition hover:text-brand"
        >
          <ArrowRight size={16} className="ltr:rotate-180" />
          {t.common.backHome}
        </Link>
      </div>
      <FeaturedApps />
    </SiteShell>
  );
}
