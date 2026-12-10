"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { useTilt } from "@/hooks/useTilt";
import type { Skill } from "@/types";
import { motion } from "framer-motion";

interface SkillBadgeProps {
  skill: Skill;
  index: number;
}

export default function SkillBadge({ skill, index }: SkillBadgeProps) {
  const tiltRef = useTilt<HTMLDivElement>({
    max: 15,
    perspective: 1000,
    scale: 1.05,
    speed: 400,
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="min-w-0"
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 24,
        delay: index * 0.05,
      }}
    >
      <div ref={tiltRef} className="h-full">
        <GlassCard
          className="group relative flex h-full min-h-16 flex-col items-center justify-center gap-3 overflow-hidden px-3 py-4 text-center sm:px-4"
          glow={false}
        >
          {/* Subtle accent glow behind the text */}
          <div className="absolute inset-0 z-0 bg-[var(--accent-blue)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-10" />

          {skill.iconUrl && (
            <img
              src={skill.iconUrl}
              alt={skill.name}
              className="z-10 h-8 w-8 object-contain opacity-80 transition-opacity group-hover:opacity-100"
            />
          )}
          <span className="z-10 max-w-full text-sm font-medium wrap-anywhere text-[var(--text-primary)]">
            {skill.name}
          </span>

          {/* Proficiency indicator */}
          {skill.proficiency && (
            <div className="z-10 flex gap-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`h-1.5 w-3 rounded-full transition-colors duration-300 ${
                    level <= skill.proficiency!
                      ? "bg-[var(--accent-cyan)] shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                      : "bg-[var(--glass-bg)]"
                  }`}
                />
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </motion.div>
  );
}
