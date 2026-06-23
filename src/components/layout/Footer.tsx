import Link from "next/link";
import { Instagram, MapPin } from "lucide-react";
import { Logo, OwlMark } from "@/components/ui/Logo";
import { Spark } from "@/components/ui/Card";

const INSTAGRAM = "https://www.instagram.com/trendora_clout/";

const groups = [
  {
    title: "Services",
    links: [
      { label: "Paid Collaboration", href: "/contact" },
      { label: "Influencer Marketing", href: "/contact" },
      { label: "Social Media Management", href: "/contact" },
      { label: "UGC", href: "/contact" },
      { label: "Creative Strategy", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Discovery", href: "/discovery" },
      { label: "Onboarding", href: "/onboarding" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Work with us", href: "/onboarding" },
      { label: "Instagram", href: INSTAGRAM },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const socials = [{ icon: Instagram, href: INSTAGRAM, label: "Instagram" }];

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.06] bg-ink-900">
      {/* Oversized wordmark glow */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-16 flex justify-center opacity-[0.04]">
        <OwlMark className="h-72 text-teal-glow" />
      </div>

      <div className="container-px relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo withTagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist/60">
              Building culturally relevant brands online. Strategy, creators and
              campaigns that turn insight into influence.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-mist/55">
              <MapPin className="h-4 w-4 text-teal-glow" /> Gurgaon, Haryana
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-mist/60 transition hover:border-teal-glow/40 hover:text-teal-glow"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-mist/40">
                {g.title}
              </h4>
              <ul className="space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-mist/65 transition hover:text-cloud"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-mist/40">
            © {new Date().getFullYear()} Trendora Clout. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-teal-glow/70">
            <Spark className="h-3 w-3 animate-twinkle" />
            SEE BEYOND. PLAN SMARTER. CREATE IMPACT.
          </p>
        </div>
      </div>
    </footer>
  );
}
