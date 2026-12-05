"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { navigation } from "@/config/navigation";
import ThemeToggle from "@/components/shared/theme-toggle";

const sections = navigation
  .filter((item) => item.href.startsWith("#"))
  .map((item) => item.href.slice(1));

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 8);

      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const currentSection = [...sections].reverse().find((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 100;
      });

      if (currentSection) setActiveSection(currentSection);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const navigateTo = useCallback(
    (href: string) => {
      setMenuOpen(false);
      const target = href === "/" ? null : document.querySelector(href);
      const top = target
        ? target.getBoundingClientRect().top + window.scrollY - 76
        : 0;

      window.scrollTo({
        top,
        behavior: shouldReduceMotion ? "instant" : "smooth",
      });
      setActiveSection(href === "/" ? "home" : href.slice(1));
    },
    [shouldReduceMotion],
  );

  const linkClass = (isActive: boolean) =>
    `relative py-2 text-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${
      isActive ? "text-foreground" : "text-muted-foreground"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        isScrolled
          ? "border-border/70 bg-background/85 shadow-[0_1px_8px_rgba(15,23,42,0.04)] backdrop-blur-sm"
          : "border-transparent bg-background"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <Link
          href="/"
          onClick={(event) => {
            event.preventDefault();
            navigateTo("/");
          }}
          className="text-lg font-semibold tracking-tight"
        >
          Sakshi Swami
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => {
            const sectionId = item.href === "/" ? "home" : item.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo(item.href);
                }}
                aria-current={isActive ? "location" : undefined}
                className={linkClass(isActive)}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-blue-500/70 to-violet-500/70"
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.22,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <ThemeToggle />

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`h-px w-5 bg-current transition-transform duration-200 ${
              menuOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-current transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-current transition-transform duration-200 ${
              menuOpen ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-border/70 bg-background/95 px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col py-2">
              {navigation.map((item) => {
                const sectionId = item.href === "/" ? "home" : item.href.slice(1);
                const isActive = activeSection === sectionId;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo(item.href);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`${linkClass(isActive)} border-b border-border/50 py-3 last:border-0`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
