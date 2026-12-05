"use client";

import { motion, useReducedMotion } from "framer-motion";
import SocialLinks from "@/components/shared/SocialLinks";

export default function Connect() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="connect" className="border-t py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="flex flex-col gap-6 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
              GET IN TOUCH
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s Connect.
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              I&apos;m always open to discussing opportunities, collaborating on
              projects, and connecting with people in tech.
            </p>
          </div>

          <SocialLinks showLabels />
        </motion.div>
      </div>
    </section>
  );
}
