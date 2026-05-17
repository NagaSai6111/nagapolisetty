"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { skillGroups } from "@/lib/data";

export function SkillsSection() {
  const allSkills = skillGroups.flatMap((group) => group.skills);

  return (
    <section id="skills" className="relative z-10 py-28 md:py-36">
      <div className="section-shell">
        <SectionHeading
          kicker="Skills"
          title="A skill system built for strategy, interface craft, and digital growth."
          description="The technical layer and business layer are intentionally connected: web systems, analytics, marketplace thinking, branding, SEO, paid media, and e-commerce operations."
          align="center"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="relative mx-auto aspect-square max-w-[620px]">
              <div className="absolute inset-0 rounded-full border border-aureate/10" />
              <div className="absolute inset-[12%] rounded-full border border-white/10" />
              <div className="absolute inset-[24%] rounded-full border border-aureate/20" />

              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 42, ease: "linear" }}
              >
                {allSkills.slice(0, 8).map((skill, index) => {
                  const Icon = skill.icon;
                  const angle = (index / 8) * Math.PI * 2;
                  const x = 50 + Math.cos(angle) * 43;
                  const y = 50 + Math.sin(angle) * 43;
                  return (
                    <div
                      key={skill.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      <motion.div
                        className="grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-ink/70 text-aureate shadow-glow backdrop-blur-xl"
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 42, ease: "linear" }}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>

              <motion.div
                className="absolute inset-[10%]"
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 56, ease: "linear" }}
              >
                {allSkills.slice(8).map((skill, index) => {
                  const Icon = skill.icon;
                  const angle = (index / 8) * Math.PI * 2;
                  const x = 50 + Math.cos(angle) * 40;
                  const y = 50 + Math.sin(angle) * 40;
                  return (
                    <div
                      key={skill.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      <motion.div
                        className="grid h-14 w-14 place-items-center rounded-full border border-aureate/20 bg-aureate/10 text-champagne backdrop-blur-xl"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 56, ease: "linear" }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>

              <div className="absolute inset-[31%] grid place-items-center rounded-full border border-aureate/30 bg-[radial-gradient(circle,rgba(216,180,93,0.16),rgba(5,5,5,0.72)_62%)] p-8 text-center shadow-glow backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-aureate">
                  Core System
                </p>
                <p className="mt-3 text-2xl font-semibold text-champagne md:text-4xl">
                  Strategy + Code + Growth
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title} delay={index * 0.1}>
                  <GlassCard className="rounded-[32px] p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-aureate/25 bg-aureate/10 text-aureate">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-2xl font-semibold text-champagne">
                        {group.title}
                      </h3>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill.name}
                          className="transition hover:border-aureate/35 hover:bg-aureate/10 hover:text-champagne"
                        >
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
