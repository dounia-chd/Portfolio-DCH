"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download, GraduationCap, Briefcase } from "lucide-react";
import { profile, stats, education, whatIDo } from "@/data/profile";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { GradientBorder } from "@/components/shared/gradient-border";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeInUp, defaultTransition } from "@/lib/animations";

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeader
        label="About Me"
        title="Crafting Digital Excellence"
        description="Passionate engineer with a drive for innovation and security"
      />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={defaultTransition}
          className="flex justify-center"
        >
          <GradientBorder>
            <div className="relative p-2">
              <div className="relative mx-auto aspect-[3/4] w-64 overflow-hidden rounded-2xl sm:w-72">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  className="object-cover object-[center_30%] scale-105"
                  sizes="(max-width: 640px) 256px, 288px"
                  priority
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              </div>
              <div className="absolute -bottom-3 -right-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 backdrop-blur-sm">
                <span className="text-sm font-medium text-cyan-400">
                  +3 years
                </span>
              </div>
            </div>
          </GradientBorder>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={defaultTransition}
        >
          <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/70">
            {profile.bio}
          </p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                transition={defaultTransition}
                className="rounded-xl border border-foreground/10 bg-surface/90 p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-cyan-400 sm:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs text-foreground/50 sm:text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8">
            <Button asChild variant="outline">
              <a href={profile.cvUrl} download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-foreground/10 bg-surface/90 p-6 backdrop-blur-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="border-l-2 border-cyan-500/30 pl-4"
              >
                <h4 className="font-medium text-foreground">{edu.degree}</h4>
                <p className="text-sm text-cyan-400">{edu.institution}</p>
                <p className="text-xs text-foreground/40">{edu.period}</p>
                <p className="mt-2 text-sm text-foreground/60">{edu.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-foreground/10 bg-surface/90 p-6 backdrop-blur-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">What I Do</h3>
          </div>
          <ul className="space-y-4 text-foreground/70">
            {whatIDo.map((item, index) => {
              const bulletColors = [
                "bg-cyan-400",
                "bg-purple-400",
                "bg-blue-400",
                "bg-cyan-400",
                "bg-purple-400",
                "bg-blue-400",
                "bg-cyan-400",
              ];
              return (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${bulletColors[index % bulletColors.length]}`}
                  />
                  {item}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
