"use client";

import { SiteShell } from "@/components/layout/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { FeaturedApps } from "@/components/sections/FeaturedApps";
import { TechStack } from "@/components/sections/TechStack";
import { Interests } from "@/components/sections/Interests";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <FeaturedApps preview />
      <TechStack />
      <Interests />
      <About />
      <Testimonials />
      <Contact />
    </SiteShell>
  );
}
