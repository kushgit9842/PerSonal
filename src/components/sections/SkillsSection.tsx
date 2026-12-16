import { getSkillsByCategory } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-container">
      <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Skills</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(getSkillsByCategory()).map(([category, skills]) => (
          <div key={category} className="border-t border-[var(--glass-border)] pt-4">
            <h3 className="mb-2 text-lg font-semibold">{category}</h3>
            <p className="leading-relaxed text-[var(--text-secondary)]">{skills.map(({ name }) => name).join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
