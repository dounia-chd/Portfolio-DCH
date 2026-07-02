"use client";

import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  as?: "button" | "a";
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  as = "button",
}: MagneticButtonProps) {
  const { ref, position, handleMouseMove, handleMouseLeave } = useMagnetic(0.25);

  const style = {
    transform: `translate(${position.x}px, ${position.y}px)`,
  };

  const Component = as === "a" ? motion.a : motion.button;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        style={style}
        className={cn(
          "transition-transform duration-200 ease-out",
          className
        )}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </Component>
    </div>
  );
}
