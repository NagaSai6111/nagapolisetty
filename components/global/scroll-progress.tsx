"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[90] h-px w-full origin-left bg-gradient-to-r from-aureate via-champagne to-white shadow-[0_0_24px_rgba(216,180,93,0.65)]"
      style={{ scaleX }}
    />
  );
}
