"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import ProjectCard from "@/components/ui/ProjectCard";
import { getProjects } from "@/lib/data";

export default function ProjectsSection() {
  const projects = getProjects();

  return (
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
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
        <details className="mt-8">
          <summary className="w-fit cursor-pointer py-3 font-semibold">More projects</summary>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => !project.featured).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </details>
      </SectionWrapper>
  );
}
