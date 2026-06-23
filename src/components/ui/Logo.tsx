import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand owl mark — the official glowing owl + guiding star logo
 * (transparent PNG, drops cleanly onto any dark surface).
 * Sizing API is height-based: pass `h-8` etc.; width stays auto.
 */
export function OwlMark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/owl-logo.png"
      alt="Trendora Clout"
      width={401}
      height={720}
      priority={priority}
      className={cn("h-9 w-auto select-none", className)}
    />
  );
}

/** Full lockup: owl mark + TRENDORA CLOUT wordmark. */
export function Logo({
  className,
  withTagline = false,
  compact = false,
  priority = false,
}: {
  className?: string;
  withTagline?: boolean;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <OwlMark
        priority={priority}
        className="h-11 drop-shadow-[0_0_12px_rgba(54,227,217,0.55)]"
      />
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-lg font-semibold tracking-[0.18em] text-cloud">
            TRENDORA
          </span>
          <span className="block font-sans text-[10px] font-medium tracking-[0.42em] text-teal-glow/90">
            CLOUT
          </span>
          {withTagline && (
            <span className="mt-1 block text-[8px] tracking-[0.3em] text-mist/40">
              SOCIAL MEDIA AGENCY
            </span>
          )}
        </span>
      )}
    </span>
  );
}
