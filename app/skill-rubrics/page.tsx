import type { Metadata } from "next";

import SkillRubricsBody from "./skill-rubrics-body";

export const metadata: Metadata = {
  title: "Skill Rubrics · Shuroq",
  description:
    "Role-based cloud-native skill rubrics for SRE, platform engineers, Kubernetes engineers and DevOps engineers — hire, evaluate and grow with clear proficiency levels.",
};

export default function Page() {
  return <SkillRubricsBody />;
}
