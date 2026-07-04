"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import ExperienceCard from "@/components/ui/ExperienceCard";
import { getExperience } from "@/lib/data";

export default function ExperienceSection() {
  const experiences = getExperience();

  return (
    <SectionWrapper id="experience" className="relative z-10" delay={0.2}>
      <div className="mb-16 text-center md:text-left">
        <AnimatedText
          text="Experience"
          as="h2"
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          style={{ fontFamily: "var(--font-outfit)" }}
        />
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
          My professional journey building real-world software and shipping production features.
        </p>
      </div>

      <div className="relative mx-auto max-w-4xl pt-8">
        {/* Vertical Line (Desktop) */}
        <div className="absolute bottom-0 left-1/2 top-0 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-[var(--accent-violet)] via-[var(--glass-border)] to-transparent md:block" />

        <div className="flex flex-col">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
