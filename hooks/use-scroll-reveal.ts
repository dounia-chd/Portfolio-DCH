"use client";

import { useEffect, useRef } from "react";
import { useInView, useAnimation, type Variants } from "framer-motion";

export function useScrollReveal(variants?: Variants, threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return { ref, controls, isInView };
}
