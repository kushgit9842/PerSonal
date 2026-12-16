import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";
import { getProjects } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getProjects().map(({ id }) => ({ id }));
}

async function readProject(params: Props["params"]) {
  const { id } = await params;
  return getProjects().find((project) => project.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = await readProject(params);
  const title = project.title + " | Kushagra Kaushal";
  const description = project.summary;
  const images = project.imageUrl ? ["." + project.imageUrl] : [];
  return {
    title, description,
    openGraph: { title, description, images },
    twitter: { card: "summary_large_image" as const, title, description, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await readProject(params);
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
      <Link href="/#projects" className="text-[var(--text-accent)]">← Portfolio projects</Link>
      <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-4 text-xl leading-relaxed">{project.summary}</p>
      {project.imageUrl && <Image unoptimized src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.imageUrl}`} width={project.imageSize?.width ?? 960} height={project.imageSize?.height ?? 540} alt={project.title + " overview"} className="my-8 h-auto w-full rounded-xl border border-[var(--glass-border)]" />}
      {project.imageSize && project.imageUrl && (
        <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.imageUrl}`} className="mb-6 inline-block text-sm text-[var(--text-accent)] underline">
          View full-size screenshot
        </a>
      )}
      <h2 className="mb-3 text-2xl font-semibold">Engineering decisions</h2>
      {project.decisions ? (
        <dl className="space-y-4">
          {project.decisions.map(({ title, detail }) => <div key={title}><dt className="font-semibold">{title}</dt><dd className="mt-1 leading-relaxed text-[var(--text-secondary)]">{detail}</dd></div>)}
        </dl>
      ) : <p className="leading-relaxed">{project.description}</p>}
      {project.example && (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="mb-3 text-left text-lg font-semibold">{project.example.caption}</caption>
            <thead><tr>{project.example.columns.map((column) => <th key={column} scope="col" className="border-b border-[var(--glass-border)] px-2 py-2">{column}</th>)}</tr></thead>
            <tbody>{project.example.rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, index) => <td key={index} className="border-b border-[var(--glass-border)] px-2 py-3 align-top">{cell}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <p className="my-6 text-sm text-[var(--text-secondary)]">{project.techStack.join(" · ")}</p>
      <div className="flex flex-wrap items-center gap-5">
        {project.liveUrl && <a href={project.liveUrl} className="rounded-full bg-blue-700 px-5 py-3 font-medium text-white">Open live app</a>}
        {project.repoUrl && project.repoUrl !== "private" && <a href={project.repoUrl} className="text-[var(--text-accent)] underline">View repository</a>}
        {project.repoUrl === "private" && <span className="text-sm text-[var(--text-secondary)]">Private repository</span>}
      </div>
    </main>
  );
}
