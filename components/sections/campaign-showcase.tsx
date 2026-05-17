"use client";

import Image from "next/image";
import { Activity, ArrowUpRight, Play, Sparkles } from "lucide-react";

import { AnimatedCounter } from "@/components/common/animated-counter";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TiltCard } from "@/components/common/tilt-card";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { campaigns } from "@/lib/data";

function decimalPlaces(value: number) {
  return value % 1 === 0 ? 0 : value.toString().split(".")[1]?.length ?? 0;
}

export function CampaignShowcase() {
  return (
    <section id="campaigns" className="relative z-10 overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 bg-[radial-gradient(circle,rgba(216,180,93,0.16),transparent_58%)] blur-3xl" />
      <div className="section-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Campaigns"
            title="Cultural campaigns engineered as growth systems."
            description="Real campaign creatives, measurable reach, engagement loops, review growth, and conversion outcomes presented as premium digital case studies."
          />

          <Reveal className="max-w-sm">
            <GlassCard className="rounded-3xl p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aureate">
                Signature Result
              </p>
              <p className="mt-3 text-4xl font-semibold text-champagne">4+ Cr</p>
              <p className="mt-2 text-sm leading-7 text-smoke">
                Instagram reach achieved through the Women&apos;s Day campaign, supported
                by 2 Cr YouTube views.
              </p>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <GlassCard className="rounded-[34px] p-3 md:p-4">
            <div className="relative overflow-hidden rounded-[26px] border border-white/10">
              <Image
                src="/assets/campaigns/gorintaku-participants.png"
                alt="Ashada Gorintaku campaign participant submissions collage"
                width={1600}
                height={620}
                className="h-56 w-full object-cover md:h-80"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-aureate">
                    UGC Participation Surface
                  </p>
                  <p className="mt-2 max-w-2xl text-2xl font-semibold text-champagne md:text-4xl">
                    Hundreds of real entries turned campaign reach into proof of community.
                  </p>
                </div>
                <Badge className="bg-ink/60">559+ Entries</Badge>
              </div>
            </div>
          </GlassCard>
        </Reveal>

        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          {campaigns.map((campaign, index) => (
            <Reveal key={campaign.title} delay={(index % 2) * 0.08}>
              <TiltCard>
                <GlassCard className="group h-full rounded-[34px] p-4 transition duration-300 hover:border-aureate/40 hover:bg-aureate/[0.06]">
                  <div className="grid h-full gap-5 md:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-72 overflow-hidden rounded-[26px] border border-white/10 bg-graphite">
                      {campaign.video ? (
                        <video
                          src={campaign.video}
                          className="h-full w-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                          poster={campaign.image}
                          aria-label={`${campaign.title} campaign video`}
                        />
                      ) : campaign.image ? (
                        <Image
                          src={campaign.image}
                          alt={`${campaign.title} campaign creative`}
                          fill
                          className="object-cover transition duration-700 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 38vw"
                        />
                      ) : (
                        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_30%,rgba(216,180,93,0.22),transparent_54%),linear-gradient(135deg,#161412,#050505)]">
                          <div className="relative h-44 w-44 rounded-full border border-aureate/25">
                            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aureate shadow-glow" />
                            {[0, 1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className="absolute h-2.5 w-2.5 rounded-full bg-champagne/80"
                                style={{
                                  left: `${50 + Math.cos(dot) * 38}%`,
                                  top: `${50 + Math.sin(dot) * 38}%`
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/86 via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-ink/50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-aureate backdrop-blur-xl">
                        {campaign.video ? (
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        Live Signal
                      </div>
                    </div>

                    <div className="flex flex-col p-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-aureate">
                            {campaign.eyebrow}
                          </p>
                          <h3 className="mt-3 text-2xl font-semibold text-champagne">
                            {campaign.title}
                          </h3>
                        </div>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-aureate">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-smoke">
                        {campaign.description}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {campaign.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.035] p-3"
                          >
                            <p className="text-xl font-semibold text-champagne">
                              <AnimatedCounter
                                value={stat.value}
                                suffix={stat.suffix}
                                decimals={decimalPlaces(stat.value)}
                              />
                            </p>
                            <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-smoke">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 pt-6">
                        {campaign.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-7">
          <GlassCard className="rounded-[32px] p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-aureate">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Campaign Design Logic
                </p>
                <p className="mt-2 text-pretty text-lg text-smoke">
                  Participation, cultural timing, platform-native creatives, and measurable
                  outcomes are treated as one connected system.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {["Reach", "Trust", "Conversion"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-aureate/20 bg-aureate/10 px-4 py-3 text-sm font-semibold text-champagne"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
