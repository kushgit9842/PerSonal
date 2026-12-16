import Link from "next/link";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.id}/`;
  return (
    <article className="glass flex h-full flex-col overflow-hidden">
      {project.imageUrl && (
        <Link
          href={href}
          aria-label={`Read about ${project.title}`}
          className="block aspect-video bg-cover bg-top bg-no-repeat"
          style={{
            backgroundImage: `url(.${project.imageUrl})`,
            aspectRatio: project.imageSize && `${project.imageSize.width} / ${project.imageSize.height}`,
            backgroundSize: project.imageSize && "contain",
          }}
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold"><Link href={href}>{project.title}</Link></h3>
        <p className="my-3 leading-relaxed text-[var(--text-secondary)]">{project.summary}</p>
        <p className="mt-auto text-sm text-[var(--text-secondary)]">{project.techStack.slice(0, 3).join(" · ")}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[var(--text-accent)]">
          <Link href={href} aria-label={`Case study for ${project.title}`}>Case study →</Link>
          {project.liveUrl ? <a href={project.liveUrl}>Live app ↗</a> : project.repoUrl && project.repoUrl !== "private" && <a href={project.repoUrl}>Repository ↗</a>}
        </div>
      </div>
    </article>
  );
}
