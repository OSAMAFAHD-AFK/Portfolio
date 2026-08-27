"use client";

import type { ReactNode } from "react";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandCursor } from "@/components/ui/BrandCursor";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AmbientBackground />
      <div className="noise" />
      <BrandCursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
