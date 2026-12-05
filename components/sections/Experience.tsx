"use client";

import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    role: "AI for Sustainability Virtual Intern",
    organization: "1M1B Foundation, IBM SkillsBuild & AICTE",
    duration: "July – September 2026",
    description:
      "Worked on AquaLens AI, an AI-powered water-footprint information tool using a curated knowledge base.",
  },
  {
    role: "Web Development Intern",
    organization: "InAmigos Foundation",
    duration: "June 9 – June 23, 2026",
    description: "Gained practical experience in web development.",
  },
];

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="border-t py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="mb-8 max-w-2xl sm:mb-10"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            EXPERIENCE
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Work experience.
          </h2>
        </motion.div>

        <div className="relative max-w-4xl before:absolute before:bottom-4 before:left-[3px] before:top-2 before:w-px before:bg-border">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.role}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: "easeOut",
              }}
              className="relative pb-8 pl-7 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 h-2 w-2 rounded-full bg-foreground ring-4 ring-background"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {experience.role}
                </h3>
                <p className="shrink-0 text-sm text-muted-foreground">
                  {experience.duration}
                </p>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground/80">
                {experience.organization}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                {experience.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
