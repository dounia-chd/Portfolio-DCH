"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
}

export function GradientBorder({ children, className }: GradientBorderProps) {
  return (
    <div className={cn("relative rounded-2xl p-[1px]", className)}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/50 via-purple-500/50 to-blue-500/50" />
      <div className="relative rounded-2xl bg-[var(--surface)]">{children}</div>
    </div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  return (
    <motion.div
      className={cn("group relative", className)}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-cyan-500/0 opacity-0 blur-sm transition-opacity duration-500 group-hover:from-cyan-500/20 group-hover:via-purple-500/20 group-hover:to-cyan-500/20 group-hover:opacity-100" />
      {children}
    </motion.div>
  );
}
