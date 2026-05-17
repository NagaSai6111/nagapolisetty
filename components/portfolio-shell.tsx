"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { ContactSection } from "@/components/sections/contact-section";
import { AboutSection } from "@/components/sections/about-section";
import { CampaignShowcase } from "@/components/sections/campaign-showcase";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { CustomCursor } from "@/components/global/custom-cursor";
import { LoadingScreen } from "@/components/global/loading-screen";
import { ScrollProgress } from "@/components/global/scroll-progress";
import { SiteHeader } from "@/components/global/site-header";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { identity } from "@/lib/data";

const AmbientScene = dynamic(
  () => import("@/components/3d/ambient-scene").then((mod) => mod.AmbientScene),
  { ssr: false }
);

export function PortfolioShell() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoaded(true), 1350);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <SmoothScrollProvider>
      <LoadingScreen done={loaded} />
      <ScrollProgress />
      <CustomCursor />
      <AmbientScene />
      <SiteHeader />

      <main className="relative overflow-hidden">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <CampaignShowcase />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="section-shell flex flex-col gap-3 text-sm text-smoke md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 {identity.name}. Digital strategy, web systems, and growth.</p>
          <a className="text-aureate transition hover:text-champagne" href="#home">
            Back to top
          </a>
        </div>
      </footer>
    </SmoothScrollProvider>
  );
}
