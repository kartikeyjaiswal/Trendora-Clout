import type { Metadata } from "next";
import { Mail, MapPin, Clock, ShieldCheck, Instagram } from "lucide-react";
import { OnboardingForm } from "@/sections/contact/OnboardingForm";
import { Reveal } from "@/components/motion/Reveal";
import { Spark } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Onboarding — Start with Trendora Clout",
  description:
    "Tell us whether you're a brand or a creator and get a tailored onboarding plan from the Trendora Clout team within 24 hours.",
};

const assurances = [
  { icon: Clock, title: "24-hour response", body: "A real strategist replies within a day." },
  { icon: ShieldCheck, title: "Verified network", body: "Every creator is authenticity-checked." },
  { icon: Mail, title: "No spam, ever", body: "Just your tailored plan and next steps." },
];

export default function OnboardingPage() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-radial-fade" />

      <section className="container-px relative pt-36 pb-28 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — pitch */}
          <Reveal>
            <span className="eyebrow mb-5">
              <Spark className="h-3 w-3 animate-twinkle" />
              Onboarding
            </span>
            <h1 className="font-display text-[clamp(2.4rem,5vw,3.75rem)] font-semibold leading-[1.05] text-cloud">
              Let&apos;s create{" "}
              <span className="text-gradient italic">impact together.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-mist/60 sm:text-lg">
              Two minutes now saves weeks later. Tell us who you are and we&apos;ll
              build the right path — whether you&apos;re launching a campaign or
              growing your creator business.
            </p>

            <ul className="mt-9 space-y-4">
              {assurances.map((a) => (
                <li key={a.title} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-glow/10 text-teal-glow ring-1 ring-teal-glow/20">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cloud">{a.title}</p>
                    <p className="text-sm text-mist/55">{a.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-ink-50/40 p-5 text-sm text-mist/60">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-glow" /> hello@trendoraclout.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-glow" /> Gurgaon, Haryana
              </p>
              <a
                href="https://www.instagram.com/trendora_clout/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-cloud"
              >
                <Instagram className="h-4 w-4 text-teal-glow" /> @trendora_clout
              </a>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal direction="left" delay={0.1}>
            <OnboardingForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
