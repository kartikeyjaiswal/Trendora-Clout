"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

/**
 * Magnetic wrapper — drifts toward the cursor with a spring.
 * Use around buttons / CTAs. Renders a <span> so it stays inline-flex.
 */
export function Magnetic({
  children,
  className,
  strength = 0.4,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const { ref, offset, onMouseMove, onMouseLeave } = useMagnetic(strength);

  return (
    <motion.span
      ref={ref as React.RefObject<HTMLSpanElement>}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 14, mass: 0.4 }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.span>
  );
}
