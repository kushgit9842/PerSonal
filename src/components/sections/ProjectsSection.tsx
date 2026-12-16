"use client";

import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectDetails from "@/components/ui/ProjectDetails";
import { getProjects } from "@/lib/data";
import type { Project } from "@/types";

export default function ProjectsSection() {
  const projects = getProjects();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <SectionWrapper id="projects" className="relative z-10" delay={0.2}>
        <div className="mb-12 text-center md:mb-16 md:text-left">
          <AnimatedText
            text="Selected projects"
            as="h2"
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          />

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {projects.filter((project) => project.featured).map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
        <details className="mt-8">
          <summary className="w-fit cursor-pointer py-3 font-semibold">More projects</summary>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => !project.featured).map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={() => setSelectedProject(project)} />
            ))}
          </div>
        </details>
      </SectionWrapper>
      {selectedProject && (
        <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
