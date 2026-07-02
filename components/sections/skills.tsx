"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { SkillIcon } from "@/components/shared/skill-icon";
import { cn } from "@/lib/utils";

function SkillMarqueeItem({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="group flex w-28 shrink-0 flex-col items-center gap-3">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-500/20 bg-surface/90 shadow-lg shadow-cyan-500/5 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-500/50 group-hover:shadow-cyan-500/20">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
        <SkillIcon
          name={icon}
          className="relative h-8 w-8 text-cyan-400 transition-colors group-hover:text-cyan-300"
        />
      </div>
      <p className="max-w-[7rem] truncate text-center text-xs font-medium text-foreground/60 transition-colors group-hover:text-foreground">
        {name}
      </p>
    </div>
  );
}

function SkillsMarquee({
  skills,
}: {
  skills: { name: string; icon: string }[];
}) {
  const items = [...skills, ...skills];

  return (
    <div className="skills-marquee-mask relative overflow-hidden py-4">
      <div
        className="animate-skills-marquee flex w-max gap-10 px-4"
        style={{ animationDuration: `${Math.max(skills.length * 4, 24)}s` }}
      >
        {items.map((skill, index) => (
          <SkillMarqueeItem
            key={`${skill.name}-${index}`}
            name={skill.name}
            icon={skill.icon}
          />
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === activeCategory)!;

  return (
    <SectionWrapper id="skills" className="bg-surface/50">
      <SectionHeader
        label="Skills"
        title="Technical Expertise"
        description="A curated selection of technologies I work with daily"
      />

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {skillCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
              activeCategory === category.id
                ? "border border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400"
                : "border border-foreground/10 bg-foreground/5 text-foreground/60 hover:border-foreground/15 hover:text-foreground"
            )}
          >
            {category.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
        >
          <SkillsMarquee skills={current.skills} />
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
