"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader
        label="Experience"
        title="Professional Journey"
        description="My career path and key milestones"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent md:left-1/2 md:-translate-x-px" />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative mb-12 flex flex-col md:flex-row ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="hidden w-1/2 md:block" />

            <div className="absolute left-4 top-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2">
              <div className="h-3 w-3 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20" />
            </div>

            <div
              className={`ml-10 w-full md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
            >
              <div className="rounded-2xl border border-foreground/10 bg-surface/90 p-6 backdrop-blur-sm transition-all hover:border-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/5">
                <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                  {exp.period}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {exp.role}
                </h3>
                <p className="text-sm text-purple-400">{exp.company}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-foreground/40">
                  <MapPin className="h-3 w-3" />
                  {exp.location}
                </p>
                <p className="mt-3 text-sm text-foreground/60">{exp.description}</p>
                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-foreground/50"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
