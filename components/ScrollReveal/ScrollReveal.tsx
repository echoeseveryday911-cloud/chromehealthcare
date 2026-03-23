"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "./useScrollReveal";

type RevealVariant = "up" | "left" | "right" | "scale";

type ScrollRevealProps = {
  children: ReactNode;
  as?: keyof HTMLElementTagNameMap;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
};

export default function ScrollReveal({
  children,
  as = "div",
  variant = "up",
  delay = 0,
  className,
}: ScrollRevealProps) {
  const ref = useScrollReveal();
  const Tag = as as "div";

  return (
    <Tag
      ref={ref as never}
      data-reveal={variant === "up" ? undefined : variant}
      className={className}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
