import type { PersonalInfo, Project, Experience, Skill } from "@/types";

import personalData from "@/data/personal.json";
import projectsData from "@/data/projects.json";
import experienceData from "@/data/experience.json";
import skillsData from "@/data/skills.json";

export function getPersonalInfo(): PersonalInfo {
  return personalData as PersonalInfo;
}

export function getProjects(): Project[] {
  return (projectsData as Project[]).sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

export function getExperience(): Experience[] {
  return (experienceData as Experience[]).sort((a, b) => {
    // Sort by startDate descending (most recent first)
    return b.startDate.localeCompare(a.startDate);
  });
}

export function getSkills(): Skill[] {
  return skillsData as Skill[];
}

export function getSkillsByCategory(): Record<string, Skill[]> {
  const skills = getSkills();
  return skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, Skill[]>
  );
}
