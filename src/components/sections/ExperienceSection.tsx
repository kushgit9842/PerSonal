import ExperienceCard from "@/components/ui/ExperienceCard";
import { getExperience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-container">
      <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
      <div className="grid gap-5">
        {getExperience().map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}
      </div>
    </section>
  );
}
