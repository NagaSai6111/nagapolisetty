"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left"
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <span className="section-kicker">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="mt-5 text-balance text-4xl font-semibold tracking-normal text-champagne md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-pretty text-base leading-8 text-smoke md:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
