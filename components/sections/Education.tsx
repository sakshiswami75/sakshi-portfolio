"use client";

import { motion, useReducedMotion } from "framer-motion";

const education = [
  {
    year: "2027",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KLE BCA College, Nipani",
    resultLabel: "CGPA",
    result: "8.9",
    status: "Expected",
    current: true,
  },
  {
    year: "2024",
    degree: "Pre-University Course (PUC)",
    institution: "KLE G. I. Bagewadi PU College, Nipani",
    resultLabel: "Percentage",
    result: "93.17%",
    current: false,
  },
  {
    year: "2022",
    degree: "SSLC",
    institution: "Gomatesh English Medium School, Nipani",
    resultLabel: "Percentage",
    result: "93.76%",
    current: false,
  },
];

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="border-t py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="mb-8 max-w-2xl sm:mb-10"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            EDUCATION
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Academic background.
          </h2>
        </motion.div>

        <div className="relative max-w-4xl before:absolute before:bottom-5 before:left-16 before:top-5 before:w-px before:bg-border sm:before:left-[6.5rem]">
          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: "easeOut",
              }}
              className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6"
            >
              <p
                className={`pt-0.5 text-sm tabular-nums ${
                  item.current
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {item.year}
              </p>

              <div
                className={`relative min-w-0 border-l pl-5 sm:pl-6 ${
                  item.current ? "border-foreground/30" : "border-border"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[4.5px] top-2 h-2 w-2 rounded-full ring-4 ring-background ${
                    item.current ? "bg-foreground" : "bg-muted-foreground/50"
                  }`}
                />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3
                    className={`text-base tracking-tight sm:text-lg ${
                      item.current
                        ? "font-semibold text-foreground"
                        : "font-medium text-foreground/90"
                    }`}
                  >
                    {item.degree}
                  </h3>
                  {item.current && (
                    <span className="text-xs font-medium text-muted-foreground">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {item.institution}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <span>{item.resultLabel}</span>
                  <span className="mx-1.5 text-border">·</span>
                  <span className="font-medium text-foreground/80">
                    {item.result}
                  </span>
                  {item.status && (
                    <>
                      <span className="mx-1.5 text-border">·</span>
                      <span>{item.status}</span>
                    </>
                  )}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
