"use client";

import Image from "next/image";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { education, identity, metrics } from "@/lib/data";

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-28 md:py-36">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <GlassCard className="rounded-[34px] p-4">
              <div className="relative overflow-hidden rounded-[26px]">
                <Image
                  src="/assets/naga-portrait.png"
                  alt="Professional portrait of Naga Sai Chandra Prasad Polisetty"
                  width={860}
                  height={980}
                  className="h-[560px] w-full object-cover object-[50%_24%]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(5,5,5,0.78)_100%)]" />
                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-ink/62 p-5 backdrop-blur-2xl">
                  <p className="text-xs uppercase tracking-[0.22em] text-aureate">
                    Current Focus
                  </p>
                  <p className="mt-2 text-lg font-semibold text-champagne">
                    Digital transformation, e-commerce growth, and modern web systems.
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div>
            <SectionHeading
              kicker="About"
              title="A strategist who can move from brand story to code to growth execution."
              description={identity.summary}
            />

            <Reveal delay={0.1} className="mt-8">
              <p className="text-pretty text-base leading-8 text-smoke md:text-lg">
                Naga combines digital strategy, React development, Shopify operations,
                Meta campaign execution, SEO, Amazon marketplace management, and
                UI/UX optimization into one practical growth operating system. His work
                sits at the intersection of performance marketing, brand identity,
                e-commerce merchandising, and clean technical execution.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="mt-7 flex flex-wrap gap-2">
              {[
                "Digital Strategy",
                "Web Development",
                "Shopify",
                "Meta Ads",
                "SEO",
                "Amazon Marketplace",
                "Brand Growth",
                "UI/UX Optimization"
              ].map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <Reveal key={metric.label} delay={0.06 * index}>
                    <GlassCard className="h-full rounded-3xl p-5 transition duration-300 hover:border-aureate/35 hover:bg-aureate/[0.07]">
                      <Icon className="h-6 w-6 text-aureate" aria-hidden="true" />
                      <p className="mt-5 text-2xl font-semibold text-champagne">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-smoke">
                        {metric.label}
                      </p>
                      <p className="mt-4 text-sm leading-7 text-smoke">
                        {metric.description}
                      </p>
                    </GlassCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal className="mt-12">
          <GlassCard className="rounded-[32px] p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-3">
              {education.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.035] p-5"
                  >
                    <Icon className="h-5 w-5 text-aureate" aria-hidden="true" />
                    <p className="mt-4 font-semibold text-champagne">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-smoke">{item.meta}</p>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
