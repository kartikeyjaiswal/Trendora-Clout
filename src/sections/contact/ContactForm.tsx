"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  inquiryTypes,
  type ContactFormValues,
} from "@/lib/validation";
import { EASE } from "@/lib/utils";

const inquiryOptions = [
  { value: "", label: "Select an inquiry type…" },
  ...inquiryTypes.map((t) => ({ value: t, label: t })),
];

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  async function onSubmit() {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1100)); // mock send
    setSubmitting(false);
    setDone(true);
  }

  return (
    <div className="glass relative overflow-hidden rounded-3xl border-white/10 p-6 shadow-card sm:p-8">
      {/* corner glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-teal-glow/10 blur-3xl" />

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative py-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-glow/15 ring-1 ring-teal-glow/40"
            >
              <Check className="h-9 w-9 text-teal-glow" strokeWidth={3} />
            </motion.div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-cloud">
              Message sent.
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-mist/60">
              Thanks for reaching out — a real person from our team will reply
              within one business day.
            </p>
            <button
              onClick={() => {
                setDone(false);
                reset();
              }}
              className="mt-6 text-sm font-medium text-teal-glow transition hover:text-cloud"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative space-y-5"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="name"
                label="Name"
                placeholder="Your full name"
                {...register("name")}
                error={errors.name?.message}
              />
              <Input
                id="email"
                type="email"
                label="Email"
                placeholder="you@email.com"
                {...register("email")}
                error={errors.email?.message}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="company"
                label="Company / Brand"
                placeholder="Optional"
                {...register("company")}
                error={errors.company?.message}
              />
              <Select
                id="inquiry"
                label="Inquiry type"
                options={inquiryOptions}
                {...register("inquiry")}
                error={errors.inquiry?.message}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block text-xs font-medium tracking-wide text-mist/70"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell us about your brand, campaign or question…"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-cloud placeholder:text-mist/35 transition-all duration-200 focus:border-teal-glow/50 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-teal-glow/20"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-rose-400">{errors.message.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <p className="text-xs text-mist/45">
                We reply within one business day.
              </p>
              <Button type="submit" magnetic={false} disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
