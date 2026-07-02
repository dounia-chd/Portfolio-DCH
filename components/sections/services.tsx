"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cloud,
  Server,
  Shield,
  Blocks,
  Smartphone,
  Activity,
  Bug,
  Brain,
  Webhook,
  ChevronDown,
} from "lucide-react";
import { services } from "@/data/services";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeInUp, defaultTransition } from "@/lib/animations";

const INITIAL_VISIBLE = 6;

const iconMap: Record<string, React.ReactNode> = {
  code: <Code2 className="h-7 w-7" />,
  smartphone: <Smartphone className="h-7 w-7" />,
  cloud: <Cloud className="h-7 w-7" />,
  server: <Server className="h-7 w-7" />,
  shield: <Shield className="h-7 w-7" />,
  activity: <Activity className="h-7 w-7" />,
  bug: <Bug className="h-7 w-7" />,
  brain: <Brain className="h-7 w-7" />,
  api: <Webhook className="h-7 w-7" />,
  blocks: <Blocks className="h-7 w-7" />,
};

export function ServicesSection() {
  const [showAll, setShowAll] = useState(false);
  const hasMore = services.length > INITIAL_VISIBLE;
  const visibleServices = showAll
    ? services
    : services.slice(0, INITIAL_VISIBLE);

  return (
    <SectionWrapper id="services">
      <SectionHeader
        label="Services"
        title="What I Offer"
        description="Professional services tailored to your technical needs"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleServices.map((service) => (
            <motion.div
              key={service.id}
              layout
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.95 }}
              transition={defaultTransition}
              className="group relative overflow-hidden rounded-2xl border border-foreground/10 bg-surface/90 p-6 backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
            >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />

            <div className="relative">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-400 transition-transform duration-300 group-hover:scale-110">
                {iconMap[service.icon] ?? <Code2 className="h-7 w-7" />}
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                {service.description}
              </p>
            </div>
          </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll((prev) => !prev)}
            className="gap-2"
          >
            {showAll ? "View Less" : "View More"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
            />
          </Button>
        </motion.div>
      )}
    </SectionWrapper>
  );
}
