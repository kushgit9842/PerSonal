"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { useTilt } from "@/hooks/useTilt";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

export default function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({
    max: 10,
    perspective: 1200,
    scale: 1.03,
    speed: 400,
    glare: true,
    maxGlare: 0.12,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <div ref={tiltRef} className="h-full">
        <GlassCard className="group relative flex h-full flex-col overflow-hidden p-0">
          <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[var(--glass-bg)]">
            <div
              className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
              style={{
                background: project.imageUrl
                  ? `url(${project.imageUrl}) top center/cover no-repeat`
                  : "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.15))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent" />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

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

            <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-accent)]">
              View details
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>

          <button
            type="button"
            aria-label={`View project details for ${project.title}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onOpen();
            }}
            className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
          />
        </GlassCard>
      </div>
    </motion.div>
  );
}
