import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Spark } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/** Page section wrapper with consistent vertical rhythm + container. */
export function Section({
  children,
  className,
  id,
  containered = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  containered?: boolean;
}) {
  return (
    <section id={id} className={cn("relative py-16 sm:py-20 lg:py-24", className)}>
      <div className={containered ? "container-px" : undefined}>{children}</div>
    </section>
  );
}

/** Brand marker: the star glyph + an uppercase label (replaces generic dots). */
function Marker({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Spark className="h-3 w-3 text-teal-glow" />
      <span className="text-[11px] font-medium uppercase tracking-label text-teal-glow/85">
        {label}
      </span>
    </span>
  );
}

/**
 * Editorial section header. Left-aligned by default; `align="center"` where it
 * earns it. The eyebrow uses the brand star as its marker — a true brand signal,
 * not a decorative sequence number (numbers live only where order is real, e.g.
 * the How-It-Works steps).
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  className?: string;
  action?: ReactNode;
}) {
  if (align === "center") {
    return (
      <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
        {eyebrow && <Marker label={eyebrow} className="mb-5 justify-center" />}
        <h2 className="text-balance font-display text-display-md font-semibold text-cloud">
          {title}
        </h2>
        {lead && (
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lead text-mist/65">
            {lead}
          </p>
        )}
      </Reveal>
    );
  }

  return (
    <Reveal className={className}>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          {eyebrow && <Marker label={eyebrow} className="mb-5" />}
          <h2 className="text-balance font-display text-display-md font-semibold text-cloud">
            {title}
          </h2>
          {lead && (
            <p className="mt-5 max-w-xl text-pretty text-lead text-mist/65">{lead}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  );
}
