"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems, RESUME_PATH } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-[80] px-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-ink/55 px-3 py-2 shadow-glass backdrop-blur-2xl">
        <a href="#home" className="flex items-center gap-3 rounded-full pl-2">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-aureate/40 bg-aureate/10 text-aureate">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-champagne sm:inline">
            Naga Sai
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-smoke transition hover:bg-white/[0.06] hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild size="sm" variant="secondary">
            <a href={RESUME_PATH} download>
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </Button>
          <Button asChild size="sm">
            <a href="#contact">Contact</a>
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-champagne lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <div
        className={cn(
          "mx-auto mt-3 grid max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-ink/85 shadow-glass backdrop-blur-2xl transition-all lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="grid gap-1 p-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-smoke transition hover:bg-white/[0.06] hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_PATH}
            download
            className="rounded-2xl px-4 py-3 text-sm font-semibold text-aureate transition hover:bg-aureate/10"
          >
            Download Resume
          </a>
        </div>
      </div>
    </motion.header>
  );
}
