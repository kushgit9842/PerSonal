"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { useTilt } from "@/hooks/useTilt";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const tiltRef = useTilt<HTMLDivElement>({
    max: 10,
    perspective: 1200,
    scale: 1.03,
    speed: 400,
    glare: true,
    maxGlare: 0.12,
  });

  return (
    <>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="h-full"
      >
        <div ref={tiltRef} className="h-full">
          <GlassCard
            className="group flex h-full cursor-pointer flex-col overflow-hidden p-0"
            onClick={() => setIsExpanded(true)}
          >
            {/* Image / Gradient Placeholder */}
            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[var(--glass-bg)]">
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: project.imageUrl
                    ? `url(${project.imageUrl}) top center/cover no-repeat`
                    : `linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.15))`,
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Tech Stack */}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[var(--glass-bg)] px-2 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="rounded-md bg-[var(--glass-bg)] px-2 py-1 text-xs text-[var(--text-muted)]">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            </div>
          </GlassCard>
        </div>
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setIsExpanded(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute right-4 top-4 rounded-lg p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                aria-label="Close project details"
                id={`close-project-${project.id}`}
              >
                <X className="h-5 w-5" />
              </button>

              {/* Title */}
              <h3 className="mb-2 text-2xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h3>

              {/* Impact badge */}
              {project.impact && (
                <div className="mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
                    📈 {project.impact}
                  </span>
                </div>
              )}

              {/* Description */}
              <p className="mb-6 leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="glass rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg"
                    style={{ background: "var(--gradient-primary)" }}
                    id={`live-${project.id}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {project.repoUrl && project.repoUrl !== "private" && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                    id={`repo-${project.id}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    Source Code
                  </a>
                )}
                {project.repoUrl === "private" && (
                  <div className="glass flex cursor-not-allowed items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--text-muted)] opacity-75">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    Private Repo
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
