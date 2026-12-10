"use client";

import { useEffect, useRef } from "react";
import { CodeXml, ExternalLink, LockKeyhole, X } from "lucide-react";
import type { Project } from "@/types";

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

const actionClass = "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] sm:flex-none sm:gap-2 sm:px-4";

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-details-title"
      onClose={onClose}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
      className="project-details fixed inset-0 m-auto max-w-none overflow-hidden rounded-2xl border border-[var(--glass-border-hover)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-2xl open:grid open:grid-rows-[auto_minmax(0,1fr)_auto] sm:rounded-3xl"
    >
      <header className="flex min-w-0 items-start justify-between gap-3 border-b border-[var(--glass-border)] px-4 py-3 sm:px-6 sm:py-4">
        <h2 id="project-details-title" className="min-w-0 self-center wrap-anywhere text-xl leading-tight font-bold sm:text-2xl">
          {project.title}
        </h2>
        <button
          type="button"
          autoFocus
          aria-label="Close project details"
          onClick={() => dialogRef.current?.close()}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-primary)] transition-colors hover:bg-[var(--glass-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>

      <div
        role="region"
        aria-label="Project description and technologies"
        tabIndex={0}
        className="min-h-0 space-y-5 overflow-y-auto overscroll-contain px-4 py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-blue)] sm:px-6 sm:py-5"
      >
        <p className="leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

        {project.impact && (
          <p className="rounded-xl border-l-2 border-[var(--accent-cyan)] bg-[var(--glass-bg)] px-3 py-2 text-sm leading-relaxed text-[var(--text-primary)]">
            {project.impact}
          </p>
        )}

        <section aria-labelledby="project-technologies">
          <h3 id="project-technologies" className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
            Technologies
          </h3>
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li key={tech} className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1 text-sm text-[var(--text-secondary)]">
                {tech}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {(project.liveUrl || project.repoUrl) && (
        <footer className="flex flex-wrap items-center gap-2 border-t border-[var(--glass-border)] bg-[var(--bg-secondary)] px-4 py-3 sm:px-6 sm:py-4">
          {project.liveUrl && (
            <a
              id={`live-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${actionClass} bg-blue-700 text-white hover:bg-blue-600`}
            >
              <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
              Live Demo
            </a>
          )}
          {project.repoUrl === "private" ? (
            <span className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-[var(--text-secondary)]">
              <LockKeyhole aria-hidden="true" className="size-4 shrink-0" />
              Private Repo
            </span>
          ) : project.repoUrl && (
            <a
              id={`repo-${project.id}`}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${actionClass} border border-[var(--glass-border-hover)] bg-[var(--glass-bg)] text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)]`}
            >
              <CodeXml aria-hidden="true" className="size-4 shrink-0" />
              Source Code
            </a>
          )}
        </footer>
      )}
    </dialog>
  );
}
