"use client";

import { ArrowDownToLine, Linkedin, Mail, Phone, Send, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { identity, RESUME_PATH } from "@/lib/data";

export function ContactSection() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app with the message prepared.");
  };

  return (
    <section id="contact" className="relative z-10 overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(216,180,93,0.18),transparent_50%)]" />
      <div className="section-shell">
        <SectionHeading
          kicker="Contact"
          title="Let's Build Something Powerful Together"
          description="For digital strategy, high-performance websites, e-commerce systems, campaign growth, or React development opportunities."
          align="center"
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-[0.86fr_1.14fr]">
          <Reveal>
            <GlassCard className="h-full rounded-[34px] p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-aureate/30 bg-aureate/10 text-aureate">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-aureate">
                    Direct Connect
                  </p>
                  <p className="mt-1 text-sm text-smoke">
                    Open for strategy, web, and growth roles.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4">
                <a
                  href={`mailto:${identity.email}`}
                  className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-aureate/30 hover:bg-aureate/10"
                >
                  <Mail className="h-5 w-5 text-aureate" aria-hidden="true" />
                  <span className="text-sm text-champagne">{identity.email}</span>
                </a>
                <a
                  href={`tel:${identity.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-aureate/30 hover:bg-aureate/10"
                >
                  <Phone className="h-5 w-5 text-aureate" aria-hidden="true" />
                  <span className="text-sm text-champagne">{identity.phone}</span>
                </a>
                <a
                  href={identity.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-aureate/30 hover:bg-aureate/10"
                >
                  <Linkedin className="h-5 w-5 text-aureate" aria-hidden="true" />
                  <span className="text-sm text-champagne">LinkedIn Profile</span>
                </a>
                <a
                  href={RESUME_PATH}
                  download
                  className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-aureate/30 hover:bg-aureate/10"
                >
                  <ArrowDownToLine className="h-5 w-5 text-aureate" aria-hidden="true" />
                  <span className="text-sm text-champagne">Download Resume</span>
                </a>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard className="rounded-[34px] p-6 md:p-8">
              <form className="grid gap-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium text-champagne">
                    Name
                    <input
                      name="name"
                      required
                      className="h-14 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-champagne outline-none transition placeholder:text-smoke/55 focus:border-aureate/50"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-champagne">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      className="h-14 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-champagne outline-none transition placeholder:text-smoke/55 focus:border-aureate/50"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="grid gap-2 text-sm font-medium text-champagne">
                  Message
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="resize-none rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-champagne outline-none transition placeholder:text-smoke/55 focus:border-aureate/50"
                    placeholder="Tell me about the project, role, or growth opportunity."
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" size="lg">
                    Send Message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  {status ? (
                    <p className="text-sm text-smoke" role="status">
                      {status}
                    </p>
                  ) : null}
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
