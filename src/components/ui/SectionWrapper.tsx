"use client";

import React from "react";
import {
  useScrollAnimation,
  type AnimationType,
} from "@/hooks/useScrollAnimation";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  animation?: AnimationType;
  delay?: number;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
  animation = "reveal-3d",
  delay = 0,
}: SectionWrapperProps) {
  const ref = useScrollAnimation<HTMLElement>({
    type: animation,
    delay,
    duration: 0.9,
  });

  return (
    <section
      ref={ref}
      id={id}
      className={`section-container relative ${className}`}
    >
      {children}
    </section>
  );
}
