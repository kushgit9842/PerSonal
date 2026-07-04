"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import type { Experience } from "@/types";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const isPresent = !experience.endDate || experience.endDate === "Present";

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
      className="relative mb-12 w-full md:mb-16"
    >
      <div className="flex flex-col md:flex-row md:items-center">
        {/* Timeline Dot (Desktop) */}
        <div className="absolute left-0 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[var(--bg-primary)] bg-[var(--accent-violet)] shadow-[0_0_10px_rgba(139,92,246,0.8)] md:left-1/2 md:block" />
        
        {/* Date / Location Side */}
        <div
          className={`mb-4 w-full md:mb-0 md:w-1/2 md:px-8 ${
            index % 2 === 0 ? "md:text-right" : "md:order-last md:text-left"
          }`}
        >
          <div className="flex items-center gap-3 md:inline-flex">
            <h4 className="text-lg font-semibold text-[var(--accent-blue)]">
              {experience.startDate} — {experience.endDate || "Present"}
            </h4>
            {isPresent && (
              <span className="animate-pulse rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">
                Current
              </span>
            )}
          </div>
          {experience.location && (
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {experience.location}
            </p>
          )}
        </div>

        {/* Card Side */}
        <div
          className={`w-full md:w-1/2 md:px-8 ${
            index % 2 === 0 ? "md:order-last" : ""
          }`}
        >
          <GlassCard className="relative overflow-hidden border-l-4 border-l-[var(--accent-violet)] p-6 md:p-8">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              {experience.role}
            </h3>
            
            {experience.companyUrl ? (
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-cyan)]"
              >
                {experience.company}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <p className="mt-1 font-medium text-[var(--text-secondary)]">
                {experience.company}
              </p>
            )}

            <ul className="my-6 space-y-3">
              {experience.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start text-[var(--text-secondary)]">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                  <span className="leading-relaxed">{achievement}</span>
                </li>
              ))}
            </ul>

            {experience.technologies && (
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-[var(--glass-bg)] px-2 py-1 text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}
