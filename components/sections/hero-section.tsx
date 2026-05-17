"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowDownToLine,
  BarChart3,
  Mail,
  MousePointer2,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { heroSignals, identity, RESUME_PATH } from "@/lib/data";

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 18 });
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.08,
          delay: 0.55
        }
      );
      gsap.fromTo(
        ".hero-rise",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.95
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={rootRef}
      onPointerMove={handlePointerMove}
      className="section-shell relative z-10 grid min-h-screen items-center gap-14 pb-20 pt-36 lg:grid-cols-[1.02fr_0.98fr] lg:pt-28"
    >
      <div className="absolute inset-0 -z-10 lux-grid opacity-80" />
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-aureate/10 blur-3xl" />

      <div className="max-w-3xl">
        <div className="hero-rise section-kicker opacity-0">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Digital strategist / web systems / growth
        </div>

        <h1 className="mt-8 overflow-hidden text-balance text-5xl font-semibold leading-[0.96] tracking-normal text-champagne md:text-7xl xl:text-[6.7rem]">
          {"Digital Lead & Web Strategist".split(" ").map((word) => (
            <span key={word} className="mr-4 inline-block overflow-hidden pb-2">
              <span className="hero-word inline-block opacity-0">{word}</span>
            </span>
          ))}
        </h1>

        <p className="hero-rise mt-7 max-w-2xl text-pretty text-lg leading-8 text-smoke opacity-0 md:text-xl">
          {identity.headline}
        </p>

        <div className="hero-rise mt-9 flex flex-col gap-3 opacity-0 sm:flex-row">
          <Button asChild size="lg">
            <a href="#projects">
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={RESUME_PATH} download>
              Download Resume
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">
              Contact Me
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="hero-rise mt-10 grid gap-3 opacity-0 sm:grid-cols-3">
          {heroSignals.map((signal) => {
            const Icon = signal.icon;
            return (
              <GlassCard key={signal.label} className="rounded-3xl p-4">
                <Icon className="h-5 w-5 text-aureate" aria-hidden="true" />
                <p className="mt-3 text-lg font-semibold text-champagne">
                  {signal.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-smoke">
                  {signal.label}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <div className="relative min-h-[620px] lg:min-h-[720px]">
        <motion.div
          className="absolute right-0 top-12 w-full max-w-[520px] lg:top-8 xl:top-4"
          style={{ x: portraitX, y: portraitY }}
        >
          <GlassCard className="image-shine rounded-[36px] p-4">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-carbon">
              <Image
                src="/assets/naga-portrait.png"
                alt="Naga Sai Chandra Prasad Polisetty professional portrait"
                width={960}
                height={1320}
                priority
                className="h-[520px] w-full object-cover object-[50%_28%] md:h-[580px] xl:h-[640px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(5,5,5,0.82)_100%)]" />
              <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-ink/56 p-5 backdrop-blur-2xl">
                <p className="text-sm font-semibold text-champagne">
                  {identity.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-aureate">
                  Digital Lead / Creative Technologist
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          className="absolute left-0 top-10 hidden w-64 md:block"
          animate={{ y: [0, -18, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          <GlassCard className="rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-smoke">
                Growth Pulse
              </span>
              <BarChart3 className="h-5 w-5 text-aureate" aria-hidden="true" />
            </div>
            <div className="mt-5 flex items-end gap-2">
              {[42, 64, 50, 78, 92, 74].map((height, index) => (
                <span
                  key={index}
                  className="w-full rounded-full bg-gradient-to-t from-bronze to-champagne"
                  style={{ height }}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          className="absolute bottom-12 left-6 hidden w-72 md:block"
          animate={{ y: [0, 16, 0] }}
          transition={{ repeat: Infinity, duration: 7.5, ease: "easeInOut" }}
        >
          <GlassCard className="rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-aureate/15 text-aureate">
                <MousePointer2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-champagne">
                  E-commerce journey map
                </p>
                <p className="text-xs text-smoke">
                  Search to cart to repeat growth
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
