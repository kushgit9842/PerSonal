import type { Experience } from "@/types";

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

function dateLabel(date: string) {
  return monthYear.format(new Date(date + "-01T00:00:00Z"));
}

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <article className="glass grid gap-5 p-6 sm:p-8 md:grid-cols-[minmax(13rem,1fr)_2fr]">
      <header>
        <h3 className="text-xl font-semibold">{experience.role}</h3>
        <p className="mt-1 font-medium text-[var(--text-accent)]">{experience.company}</p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {dateLabel(experience.startDate)} – {experience.endDate && experience.endDate !== "Present" ? dateLabel(experience.endDate) : "Present"}
        </p>
        <p className="text-sm text-[var(--text-secondary)]">{experience.location}</p>
      </header>
      <div>
        <ul className="list-disc space-y-3 ps-5 leading-relaxed marker:text-[var(--accent-cyan)]">
          {experience.achievements.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-5 text-sm text-[var(--text-secondary)]">{experience.technologies?.join(" · ")}</p>
      </div>
    </article>
  );
}
