import type { Metadata } from "next";
import { Mail, Briefcase, Instagram, Clock, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/sections/contact/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spark } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Contact — Talk to Trendora Clout",
  description:
    "Get in touch with Trendora Clout for brand collaborations, creator partnerships, press or general questions. Based in Gurgaon — we reply within one business day.",
};

const channels = [
  {
    icon: Mail,
    label: "Email us",
    value: "hello@trendoraclout.com",
    href: "mailto:hello@trendoraclout.com",
    hint: "Fastest way to reach the team",
  },
  {
    icon: Briefcase,
    label: "Business inquiries",
    value: "Brand campaigns & partnerships",
    href: "/onboarding",
    hint: "Start a tailored onboarding",
  },
  {
    icon: Instagram,
    label: "Social",
    value: "@trendora_clout",
    href: "https://www.instagram.com/trendora_clout/",
    hint: "See our latest creator work",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within 1 business day",
    hint: "Real strategists, no bots",
  },
];

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-radial-fade" />
      <div className="pointer-events-none absolute -left-20 top-24 hidden h-[26rem] w-[26rem] rounded-full bg-teal/[0.06] blur-[130px] lg:block" />
      <div className="pointer-events-none absolute -right-24 top-1/2 hidden h-[28rem] w-[28rem] rounded-full bg-teal-glow/[0.05] blur-[140px] lg:block" />

      <section className="container-px relative pt-36 pb-28 sm:pt-40">
        {/* Hero */}
        <Reveal className="max-w-3xl">
          <span className="eyebrow mb-5">
            <Spark className="h-3 w-3 animate-twinkle" />
            Contact
          </span>
          <h1 className="text-balance font-display text-display-lg font-semibold text-cloud">
            Let&apos;s build something{" "}
            <span className="text-gradient italic">worth following.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lead text-mist/65">
            Whether you&apos;re a brand ready to launch or a creator ready to grow,
            tell us where you want to go — we&apos;ll map the path. Based in Gurgaon,
            working with brands everywhere.
          </p>
        </Reveal>

        {/* Content */}
        <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Left — channels */}
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map((c) => {
              const external = c.href?.startsWith("http");
              const cls =
                "group flex h-full items-start gap-4 rounded-2xl border border-white/[0.07] bg-ink-50/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-glow/30";
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-glow/10 text-teal-glow ring-1 ring-teal-glow/20">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wide text-mist/50">
                      {c.label}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-sm font-semibold text-cloud">
                      {c.value}
                      {c.href && (
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-teal-glow opacity-0 transition group-hover:opacity-100" />
                      )}
                    </p>
                    <p className="mt-1 text-xs text-mist/50">{c.hint}</p>
                  </div>
                </>
              );
              return (
                <StaggerItem key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className={cls}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Right — form */}
          <Reveal direction="left" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
