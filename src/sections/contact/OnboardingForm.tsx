"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
} from "lucide-react";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { OwlMark } from "@/components/ui/Logo";
import {
  brandSchema,
  creatorSchema,
  industries,
  goals,
  budgets,
  platformOptions,
  followerRanges,
  nicheOptions,
} from "@/lib/validation";
import { cn, EASE } from "@/lib/utils";

type Role = "brand" | "creator";
const TOTAL = 3;

const toOpts = (arr: string[]) => [
  { value: "", label: "Select…" },
  ...arr.map((v) => ({ value: v, label: v })),
];

export function OnboardingForm() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Role | null>(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    formState: { errors },
  } = useForm<Record<string, string>>({
    resolver: zodResolver(
      role === "creator" ? creatorSchema : brandSchema,
    ) as Resolver<Record<string, string>>,
    mode: "onTouched",
  });

  function pick(r: Role) {
    setRole(r);
    reset({ role: r });
    setStep(1);
  }

  // fields to validate per step
  const stepFields: Record<number, string[]> = {
    1:
      role === "brand"
        ? ["company", "industry"]
        : ["name", "platform"],
    2:
      role === "brand"
        ? ["goal", "budget", "email"]
        : ["followers", "niche", "email"],
  };

  async function next() {
    const ok = await trigger(stepFields[step] as never);
    if (ok) setStep((s) => Math.min(s + 1, TOTAL));
  }

  async function onSubmit() {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1100)); // mock API
    setSubmitting(false);
    setDone(true);
  }

  const progress = done ? 100 : (step / TOTAL) * 100;

  return (
    <div className="glass overflow-hidden rounded-3xl border-white/10 shadow-card">
      {/* Progress bar */}
      <div className="h-1 w-full bg-white/[0.06]">
        <motion.div
          className="h-full bg-gradient-to-r from-teal to-teal-glow"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </div>

      <div className="p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {/* ---- Success ---- */}
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-glow/15 ring-1 ring-teal-glow/40"
              >
                <Check className="h-9 w-9 text-teal-glow" strokeWidth={3} />
              </motion.div>
              <h3 className="mt-6 font-display text-3xl font-semibold text-cloud">
                You&apos;re on the list.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-mist/60">
                Thanks{role === "brand" ? "" : ""} — our team will reach out within
                24 hours with your tailored{" "}
                {role === "brand" ? "campaign plan" : "creator onboarding"}.
              </p>
              <div className="mt-8 flex justify-center">
                <Button
                  variant="outline"
                  magnetic={false}
                  onClick={() => {
                    setDone(false);
                    setRole(null);
                    setStep(0);
                    reset();
                  }}
                >
                  Submit another
                </Button>
              </div>
            </motion.div>
          ) : step === 0 ? (
            /* ---- Role select ---- */
            <motion.div
              key="role"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-teal-glow/70">
                Step 1 of {TOTAL}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-cloud sm:text-3xl">
                Who are you?
              </h3>
              <p className="mt-2 text-sm text-mist/55">
                We&apos;ll tailor the next steps to you.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <RoleCard
                  icon={Building2}
                  title="I'm a Brand"
                  body="Find and collaborate with verified creators that move your audience."
                  onClick={() => pick("brand")}
                />
                <RoleCard
                  icon={Sparkles}
                  title="I'm a Creator"
                  body="Get matched with premium brands and run fairly-paid campaigns."
                  onClick={() => pick("creator")}
                />
              </div>
            </motion.div>
          ) : (
            /* ---- Steps 1 & 2 ---- */
            <motion.form
              key={`form-${step}`}
              onSubmit={handleSubmit(onSubmit)}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <input type="hidden" {...register("role")} />
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-teal-glow/70">
                  Step {step + 1} of {TOTAL}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-glow/10 px-3 py-1 text-xs font-medium capitalize text-teal-glow">
                  {role === "brand" ? <Building2 className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
                  {role}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {step === 1 && role === "brand" && (
                  <>
                    <Input id="company" label="Company name" placeholder="e.g. Lumen Skincare" {...register("company")} error={errors.company?.message as string} />
                    <Select id="industry" label="Industry" options={toOpts(industries)} {...register("industry")} error={errors.industry?.message as string} />
                  </>
                )}
                {step === 1 && role === "creator" && (
                  <>
                    <Input id="name" label="Your name" placeholder="e.g. Aria Mehta" {...register("name")} error={errors.name?.message as string} />
                    <Select id="platform" label="Main platform" options={toOpts(platformOptions)} {...register("platform")} error={errors.platform?.message as string} />
                  </>
                )}

                {step === 2 && role === "brand" && (
                  <>
                    <Select id="goal" label="Campaign goal" options={toOpts(goals)} {...register("goal")} error={errors.goal?.message as string} />
                    <Select id="budget" label="Budget range" options={toOpts(budgets)} {...register("budget")} error={errors.budget?.message as string} />
                    <div className="sm:col-span-2">
                      <Input id="email" type="email" label="Work email" placeholder="you@company.com" {...register("email")} error={errors.email?.message as string} />
                    </div>
                  </>
                )}
                {step === 2 && role === "creator" && (
                  <>
                    <Select id="followers" label="Follower range" options={toOpts(followerRanges)} {...register("followers")} error={errors.followers?.message as string} />
                    <Select id="niche" label="Niche" options={toOpts(nicheOptions)} {...register("niche")} error={errors.niche?.message as string} />
                    <div className="sm:col-span-2">
                      <Input id="email" type="email" label="Email" placeholder="you@email.com" {...register("email")} error={errors.email?.message as string} />
                    </div>
                  </>
                )}

                {step === 2 && (
                  <div className="sm:col-span-2 space-y-2">
                    <label htmlFor="message" className="block text-xs font-medium tracking-wide text-mist/70">
                      Anything else? <span className="text-mist/35">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your goals…"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-cloud placeholder:text-mist/35 focus:border-teal-glow/50 focus:outline-none focus:ring-2 focus:ring-teal-glow/20"
                      {...register("message")}
                    />
                  </div>
                )}
              </div>

              {/* Nav */}
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => (step === 1 ? (setStep(0), setRole(null)) : setStep((s) => s - 1))}
                  className="inline-flex items-center gap-1.5 text-sm text-mist/55 transition hover:text-cloud"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>

                {step < 2 ? (
                  <Button type="button" magnetic={false} onClick={next} arrow>
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" magnetic={false} disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                      </>
                    ) : (
                      <>
                        Submit
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Footer trust line */}
      {!done && (
        <div className="flex items-center gap-2 border-t border-white/[0.06] px-6 py-4 sm:px-9">
          <OwlMark className="h-5 text-teal-glow/70" />
          <p className="text-xs text-mist/40">
            Your details are private and never shared without consent.
          </p>
        </div>
      )}
    </div>
  );
}

function RoleCard({
  icon: Icon,
  title,
  body,
  onClick,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      data-cursor="hover"
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-left transition-all duration-300",
        "hover:-translate-y-1 hover:border-teal-glow/40 hover:bg-teal-glow/[0.04]",
      )}
    >
      <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-glow/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-glow/10 text-teal-glow ring-1 ring-teal-glow/25">
        <Icon className="h-6 w-6" />
      </span>
      <h4 className="mt-4 text-lg font-semibold text-cloud">{title}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-mist/55">{body}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal-glow">
        Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
}
