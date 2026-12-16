import ProjectCard from "@/components/ui/ProjectCard";
import { getProjects } from "@/lib/data";

export default function ProjectsSection() {
  const projects = getProjects();

  return (
      <section id="projects" className="section-container">
        <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Selected projects</h2>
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
      </section>
  );
}
