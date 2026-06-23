"use client";

import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-glow/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-teal-glow text-ink shadow-[0_8px_30px_-8px_rgba(54,227,217,0.6)] hover:shadow-[0_10px_44px_-6px_rgba(54,227,217,0.8)] hover:-translate-y-0.5",
  outline:
    "border border-teal-glow/30 text-mist hover:border-teal-glow/70 hover:text-cloud bg-white/[0.02] hover:bg-teal-glow/[0.06]",
  ghost: "text-mist/80 hover:text-cloud hover:bg-white/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-[15px]",
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  magnetic?: boolean;
  arrow?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  {
    variant = "primary",
    size = "md",
    href,
    magnetic = true,
    arrow = false,
    className,
    children,
    ...props
  },
  ref,
) {
  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && <ArrowUpRight className="h-4 w-4" strokeWidth={2} />}
      </span>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute -inset-y-2 -left-1/3 w-1/3 -skew-x-12 bg-white/40 opacity-0 blur-md transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
        </span>
      )}
    </>
  );

  const cls = cn(base, variants[variant], sizes[size], "group/btn", className);

  const inner = href ? (
    <Link href={href} className={cls}>
      {content}
    </Link>
  ) : (
    <button ref={ref} className={cls} {...props}>
      {content}
    </button>
  );

  return magnetic ? <Magnetic strength={0.3}>{inner}</Magnetic> : inner;
});
