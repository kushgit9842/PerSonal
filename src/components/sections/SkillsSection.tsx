"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedText from "@/components/ui/AnimatedText";
import SkillBadge from "@/components/ui/SkillBadge";
import { getSkillsByCategory } from "@/lib/data";
import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillsByCategory = getSkillsByCategory();
  const categories = Object.keys(skillsByCategory);

  return (
    <SectionWrapper id="skills" className="relative z-10" delay={0.2}>
      <div className="mb-12 text-center md:mb-16 md:text-left">
        <AnimatedText
          text="Skills & Technologies"
          as="h2"
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          style={{ fontFamily: "var(--font-outfit)" }}
        />
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)]">
          A comprehensive overview of my technical toolkit, from frontend interfaces
          to backend systems and cloud infrastructure.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {categories.map((category, index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3 className="mb-6 text-xl font-semibold text-[var(--text-primary)]">
              {category}
              <span className="ml-4 inline-block h-px w-24 bg-gradient-to-r from-[var(--accent-cyan)] to-transparent align-middle opacity-50" />
            </h3>
            
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {skillsByCategory[category].map((skill, skillIndex) => (
                <SkillBadge key={skill.name} skill={skill} index={skillIndex} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
