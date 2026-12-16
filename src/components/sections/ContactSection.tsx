import { getPersonalInfo } from "@/lib/data";

export default function ContactSection() {
  const personal = getPersonalInfo();
  return (
    <section id="contact" className="section-container">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get in touch</h2>
      <p className="mt-4 text-lg text-[var(--text-secondary)]">For software engineering opportunities or project collaborations, email me in Jaipur.</p>
      <a href={`mailto:${personal.email}`} className="mt-5 inline-block max-w-full break-all text-xl font-semibold text-[var(--text-accent)] underline underline-offset-4">{personal.email}</a>
      <div className="mt-5 flex flex-wrap gap-6">
        <a href={personal.linkedin} className="py-2 underline">LinkedIn</a>
        <a href={personal.github} className="py-2 underline">GitHub</a>
        {personal.twitter && <a href={personal.twitter} className="py-2 underline">X</a>}
      </div>
    </section>
  );
}
