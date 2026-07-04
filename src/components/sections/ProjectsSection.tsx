"use client";

import React from "react";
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
          text="Featured Projects"
          as="h2"
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          style={{ fontFamily: "var(--font-outfit)" }}
        />
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
          A selection of my recent work, focusing on scalable architecture,
          modern web technologies, and exceptional user experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
