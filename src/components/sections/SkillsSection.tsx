import { getSkillsByCategory } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-container">
      <header className="mb-12 text-center md:mb-16 md:text-left">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Skills &amp; Technologies</h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
          The languages and tools I use to build backend systems and applied AI applications.
        </p>
      </header>
      <div className="flex flex-col gap-12">
        {Object.entries(getSkillsByCategory()).map(([category, skills]) => (
          <div key={category}>
            <h3 className="mb-6 flex items-center gap-4 text-xl font-semibold">
              {category}
              <span aria-hidden="true" className="h-px max-w-24 flex-1 bg-gradient-to-r from-[var(--accent-cyan)] to-transparent" />
            </h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {skills.map(({ name }) => (
                <li key={name} className="glass flex min-h-16 items-center justify-center px-3 py-4 text-center text-sm font-medium">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
