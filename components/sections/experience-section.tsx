"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { experience } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-28 md:py-36">
      <div className="section-shell">
        <SectionHeading
          kicker="Experience"
          title="A timeline built around execution, ownership, and measurable growth."
          description="From React delivery to brand-side digital leadership, the experience story is anchored in real platform work, marketplace optimization, category growth, and high-reach campaigns."
        />

        <div className="relative mt-16">
          <div className="absolute left-5 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-aureate via-champagne/35 to-transparent md:block" />
          <div className="grid gap-7">
            {experience.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.company} delay={index * 0.08}>
                  <div className="relative grid gap-5 md:grid-cols-[88px_1fr]">
                    <div className="hidden md:block">
                      <motion.div
                        className="grid h-11 w-11 place-items-center rounded-full border border-aureate/40 bg-aureate/15 text-aureate shadow-glow"
                        whileInView={{ scale: [0.86, 1.08, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </motion.div>
                    </div>

                    <GlassCard className="rounded-[32px] p-6 md:p-8">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aureate">
                            {item.period}
                          </p>
                          <h3 className="mt-3 text-2xl font-semibold text-champagne md:text-3xl">
                            {item.role}
                          </h3>
                          <p className="mt-2 text-lg text-smoke">{item.company}</p>
                        </div>
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-aureate md:hidden">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="mt-7 grid gap-4 lg:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-aureate"
                              aria-hidden="true"
                            />
                            <p className="text-sm leading-7 text-smoke">{highlight}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
