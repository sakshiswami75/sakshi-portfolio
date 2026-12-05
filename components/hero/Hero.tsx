"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import SocialLinks from "@/components/shared/SocialLinks";

const rotatingRoles = [
  "MERN Stack Developer",
  "Full-Stack Developer",
  "AI Enthusiast",
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const currentRole = rotatingRoles[roleIndex];
    const isRoleComplete = characterCount === currentRole.length;
    const delay = isDeleting
      ? characterCount === 0
        ? 250
        : 42
      : isRoleComplete
        ? 1400
        : 78;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && isRoleComplete) {
        setIsDeleting(true);
      } else if (isDeleting && characterCount === 0) {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % rotatingRoles.length);
      } else {
        setCharacterCount((count) => count + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [characterCount, isDeleting, roleIndex, shouldReduceMotion]);

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden pt-8 pb-14">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[45%] top-[-100px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-0 h-[350px] w-[350px] rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left — Introduction */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.12,
                },
              },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground"
            >
              FULL-STACK DEVELOPER
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m Sakshi.
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="mt-5 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.03em] text-muted-foreground sm:text-4xl lg:text-[2.8rem]"
            >
              I build web applications and explore new technologies.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-4 flex h-6 items-center text-sm font-medium text-muted-foreground sm:text-base"
            >
              <span className="sr-only">
                MERN Stack Developer. Full-Stack Developer. AI Enthusiast.
              </span>
              <span aria-hidden="true" className="inline-flex items-center whitespace-nowrap">
                {shouldReduceMotion
                  ? "Full-Stack Developer"
                  : rotatingRoles[roleIndex].slice(0, characterCount)}
                <motion.span
                  className="ml-0.5 inline-block h-4 w-px bg-current"
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: [1, 0, 1] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                  }
                />
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg"
            >
              BCA student and developer interested in full-stack development
              and AI. I enjoy working on practical projects, solving problems,
              and improving my development skills through hands-on experience.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore My Work
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full border border-input bg-background px-8 text-sm font-medium transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
              >
                View Resume
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground"
            >
              <span>Full-Stack Development</span>
              <span>•</span>
              <span>MERN Stack</span>
              <span>•</span>
              <span>Problem Solver</span>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-5">
              <SocialLinks />
            </motion.div>
          </motion.div>

          {/* Right — Profile Photo */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.85,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] sm:w-[320px] lg:w-[350px]">
              {/* Glow */}
              <div className="absolute inset-8 -z-10 rounded-full bg-blue-500/15 blur-3xl" />

              {/* Photo Frame */}
              <motion.div
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -5,
                        transition: { duration: 0.25 },
                      }
                }
                className="relative overflow-hidden rounded-[2.5rem] border bg-muted shadow-2xl"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/sakshi-profile.jpeg"
                    alt="Sakshi Swami"
                    fill
                    priority
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 350px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Identity Badge */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 10,
                  x: "-50%",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: "-50%",
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.7,
                }}
                className="absolute -bottom-5 left-1/2 whitespace-nowrap rounded-full border bg-background px-5 py-3 text-sm font-medium shadow-xl"
              >
                BCA • MERN Developer
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
