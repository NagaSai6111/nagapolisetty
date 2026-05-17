"use client";

import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: "easeInOut" } }}
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              className="h-28 w-28 rounded-full border border-aureate/30 bg-[radial-gradient(circle,rgba(216,180,93,0.18),transparent_62%)] shadow-glow"
              animate={{ rotate: 360, scale: [1, 1.06, 1] }}
              transition={{ rotate: { repeat: Infinity, duration: 2.8, ease: "linear" }, scale: { repeat: Infinity, duration: 1.8 } }}
            />
            <div className="absolute h-14 w-14 rounded-full border border-champagne/30" />
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.38em] text-aureate">
                Initializing
              </p>
              <p className="mt-2 text-sm text-smoke">Digital growth interface</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
