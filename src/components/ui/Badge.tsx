import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "teal" | "outline" | "solid";

const tones: Record<Tone, string> = {
  default: "bg-white/[0.05] text-mist/80 border border-white/10",
  teal: "bg-teal-glow/10 text-teal-glow border border-teal-glow/25",
  outline: "border border-white/15 text-mist/70",
  solid: "bg-teal-glow text-ink border border-teal-glow",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
