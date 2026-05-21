import type { RewriteSkills } from "./supabase";

export function formatSkills(skills: RewriteSkills): string {
  if (typeof skills === "string") {
    return skills;
  }

  if (Array.isArray(skills)) {
    return skills.join(", ");
  }

  return Object.entries(skills)
    .map(([category, value]) => {
      const formattedValue = Array.isArray(value) ? value.join(", ") : value;
      return `${category}: ${formattedValue}`;
    })
    .join("\n");
}
