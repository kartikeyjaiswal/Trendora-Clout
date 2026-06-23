"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn, EASE } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/discovery", label: "Discovery" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  // Scroll-direction detection (rAF-throttled): hide on scroll down, reveal on up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > last && y > 160) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-[90] flex justify-center px-4 pt-4">
      {/* Scroll progress line */}
      <motion.div
        className="absolute left-0 top-0 z-[95] h-0.5 origin-left bg-gradient-to-r from-teal to-teal-glow"
        style={{ width: "100%", scaleX: progress }}
        aria-hidden="true"
      />
      <motion.nav
        aria-label="Primary"
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: hidden && !open ? -104 : 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        className={cn(
          "flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 [transition:background-color_500ms,border-color_500ms,box-shadow_500ms] sm:px-5 lg:px-6 xl:max-w-[1400px] 2xl:max-w-[1536px]",
          scrolled
            ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]"
            : "border border-transparent bg-transparent",
        )}
      >
        <Link href="/" aria-label="Trendora Clout home" className="shrink-0">
          <Logo priority />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  active ? "text-cloud" : "text-mist/55 hover:text-cloud",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-inset ring-teal-glow/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <Button href="/onboarding" size="sm" arrow>
            Get Started
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cloud lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="glass absolute inset-x-4 top-[4.75rem] z-[80] rounded-3xl p-4 lg:hidden"
          >
            <div className="flex flex-col">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-base",
                    pathname === l.href
                      ? "bg-white/[0.06] text-cloud"
                      : "text-mist/70",
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <div className="px-2 pt-3">
                <Button href="/onboarding" className="w-full justify-center" magnetic={false} arrow>
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
