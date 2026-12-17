"use client";

import { useText } from "@/components/i18n/language-provider";
import { skillRubricsCopy } from "@/components/i18n/pages/skill-rubrics";
import SkillRubricsPage from "@/components/resources/skill-rubrics-page";

export default function SkillRubricsBody() {
  const tr = useText(skillRubricsCopy);
  return <SkillRubricsPage  tr={tr} />;
}
