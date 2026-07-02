"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Mail } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 80;

export function Navbar() {
  const [isCompact, setIsCompact] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((link) => link.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!isCompact && (
          <motion.header
            key="full-nav"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-transparent"
          >
            <nav className="container mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
              <Link
                href="#"
                className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-cyan-400"
              >
                {profile.firstName}
                <span className="text-cyan-400">.</span>
              </Link>

              <ul className="hidden items-center gap-0.5 md:flex">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-lg px-3 py-2 text-sm text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-end gap-2">
                <Link
                  href="#contact"
                  className="hidden rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-2 text-sm font-medium text-surface shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 md:inline-flex"
                >
                  Let&apos;s Connect
                </Link>

                <button
                  className="inline-flex items-center justify-center rounded-lg p-2 text-foreground md:hidden"
                  onClick={() => setIsMobileOpen(!isMobileOpen)}
                  aria-label="Toggle menu"
                >
                  {isMobileOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </button>
              </div>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isCompact && (
          <motion.header
            key="compact-nav"
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
          >
            <nav className="flex items-center gap-1 rounded-full border border-foreground/10 bg-[var(--background)]/80 px-2 py-1.5 shadow-xl shadow-foreground/10 backdrop-blur-xl">
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-foreground transition-colors hover:bg-foreground/8 hover:text-cyan-400"
                aria-label="Home"
                title="Home"
              >
                <Home className="h-4 w-4" />
              </Link>

              <div className="mx-0.5 h-5 w-px bg-foreground/8" />

              <ul className="hidden items-center gap-0.5 sm:flex">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.href.slice(1);

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        title={link.label}
                        aria-label={link.label}
                        className={cn(
                          "group relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300",
                          isActive
                            ? "bg-cyan-500/20 text-cyan-400"
                            : "text-foreground/50 hover:bg-foreground/8 hover:text-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--surface)] px-2 py-1 text-[10px] text-foreground/80 opacity-0 transition-opacity group-hover:opacity-100">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="#contact"
                title="Let's Connect"
                aria-label="Contact"
                className="ml-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-surface shadow-md shadow-cyan-500/20 transition-all hover:shadow-cyan-500/40 sm:ml-1 sm:h-auto sm:w-auto sm:rounded-full sm:px-4 sm:py-2 sm:text-xs sm:font-medium"
              >
                <Mail className="h-4 w-4 sm:hidden" />
                <span className="hidden sm:inline">Connect</span>
              </Link>

              <button
                className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/60 transition-colors hover:bg-foreground/8 hover:text-foreground sm:hidden"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label="Toggle menu"
              >
                {isMobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "fixed z-40 border border-foreground/10 bg-[var(--background)]/95 backdrop-blur-xl md:hidden",
              isCompact
                ? "top-16 left-4 right-4 rounded-2xl"
                : "top-16 left-0 right-0 border-x-0 border-t"
            )}
          >
            <ul className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4 text-cyan-400" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="#contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="mt-2 block rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-3 text-center font-medium text-surface"
                >
                  Let&apos;s Connect
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
