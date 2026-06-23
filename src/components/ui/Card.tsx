import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Base surface card. Compose with SpotlightCard for interactive glow. */
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/[0.07] bg-ink-50/50 p-6 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Four-point brand sparkle (the star above the owl). */
export function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} aria-hidden="true">
      <path
        d="M12 0 C12.6 6.4 17.6 11.4 24 12 C17.6 12.6 12.6 17.6 12 24 C11.4 17.6 6.4 12.6 0 12 C6.4 11.4 11.4 6.4 12 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}
