"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Layers3, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TiltCard } from "@/components/common/tilt-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        sizes="(max-width: 768px) 88vw, 560px"
      />
    );
  }

  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(216,180,93,0.22),transparent_44%),linear-gradient(135deg,#171410,#050505)] p-6">
      <div className="flex gap-2">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-300/80" />
        <span className="h-3 w-3 rounded-full bg-green-400/80" />
      </div>
      <div className="mt-8 grid gap-4">
        <span className="h-4 w-4/5 rounded-full bg-champagne/20" />
        <span className="h-4 w-2/3 rounded-full bg-aureate/35" />
        <span className="h-24 rounded-3xl border border-aureate/20 bg-aureate/10" />
        <div className="grid grid-cols-3 gap-3">
          <span className="h-20 rounded-2xl bg-white/[0.06]" />
          <span className="h-20 rounded-2xl bg-white/[0.09]" />
          <span className="h-20 rounded-2xl bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[110] grid place-items-center bg-ink/82 p-4 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[34px] border border-white/10 bg-carbon shadow-glass"
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <button
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink/70 text-champagne backdrop-blur-xl transition hover:bg-white/10"
              onClick={onClose}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[360px] overflow-hidden bg-graphite lg:min-h-[620px]">
                <ProjectVisual project={project} />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent lg:hidden" />
              </div>

              <div className="p-6 md:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-aureate">
                  {project.category}
                </p>
                <h3 className="mt-4 text-3xl font-semibold text-champagne md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-smoke">{project.summary}</p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>

                <div className="mt-8 grid gap-3">
                  {project.details.map((detail) => (
                    <div
                      key={detail}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-smoke"
                    >
                      {detail}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <Button asChild>
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Live Preview
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                  <Button variant="secondary" disabled>
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Private Build
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const featured = useMemo(() => projects.slice(0, 3), []);

  const scrollRail = (direction: "left" | "right") => {
    railRef.current?.scrollBy({
      left: direction === "left" ? -460 : 460,
      behavior: "smooth"
    });
  };

  return (
    <>
      <section id="projects" className="relative z-10 overflow-hidden py-28 md:py-36">
        <div className="section-shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Projects"
              title="Real web properties presented with cinematic product depth."
              description="Corporate platforms, Shopify commerce, nonprofit delivery, financial tooling, and dynamic React applications built around business outcomes."
            />

            <Reveal className="flex gap-3">
              <Button
                aria-label="Scroll projects left"
                size="icon"
                variant="secondary"
                onClick={() => scrollRail("left")}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                aria-label="Scroll projects right"
                size="icon"
                variant="secondary"
                onClick={() => scrollRail("right")}
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <GlassCard className="group rounded-[32px] p-3">
                  <button
                    className="block w-full text-left"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative aspect-[1.2] overflow-hidden rounded-[24px] border border-white/10 bg-graphite">
                      <ProjectVisual project={project} />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="bg-ink/60">{project.category}</Badge>
                        <h3 className="mt-3 text-xl font-semibold text-champagne">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          <div
            ref={railRef}
            className="scrollbar-hide mt-7 flex gap-6 overflow-x-auto scroll-smooth pb-4"
          >
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 0.06} className="min-w-[320px] md:min-w-[470px]">
                <TiltCard>
                  <GlassCard className="group h-full rounded-[34px] p-4 transition duration-300 hover:border-aureate/40 hover:bg-aureate/[0.055]">
                    <button
                      className="block h-full w-full text-left"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="relative aspect-[1.45] overflow-hidden rounded-[26px] border border-white/10 bg-graphite">
                        <ProjectVisual project={project} />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-transparent to-transparent" />
                      </div>
                      <div className="mt-5">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-aureate">
                          <Layers3 className="h-4 w-4" aria-hidden="true" />
                          {project.category}
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold text-champagne">
                          {project.title}
                        </h3>
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-smoke">
                          {project.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.slice(0, 4).map((item) => (
                            <Badge key={item}>{item}</Badge>
                          ))}
                        </div>
                      </div>
                    </button>
                  </GlassCard>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
