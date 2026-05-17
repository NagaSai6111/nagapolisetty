import * as React from "react";

import { cn } from "@/lib/utils";

export const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.055] shadow-glass backdrop-blur-2xl",
      "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-champagne/55 before:to-transparent",
      className
    )}
    {...props}
  />
));
GlassCard.displayName = "GlassCard";
