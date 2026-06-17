"use client";

import type { ReactNode } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

const EASE_OUT_QUART = [0.25, 1, 0.3, 1] as const;

/**
 * The shared scroll-reveal for /pricing sections: a section rises in as a single
 * unit (not a child-by-child cascade) when 10% of it enters the viewport, once.
 * Matches the project motion plan's standard recipe. Reduced-motion users get
 * the resolved state immediately with no transform.
 */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}) {
  const reduce = useReducedMotion();
  const Tag = as === "section" ? m.section : m.div;

  return (
    <LazyMotion features={domAnimation} strict>
      <Tag
        className={className}
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, ease: EASE_OUT_QUART }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
