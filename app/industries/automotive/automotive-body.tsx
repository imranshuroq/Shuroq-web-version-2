"use client";

import { useText } from "@/components/i18n/language-provider";
import { industryAutomotiveCopy } from "@/components/i18n/pages/industry-automotive";
import { industrySharedCopy } from "@/components/i18n/pages/industries";
import { getIndustry, industries } from "@/components/industry/industry-data";
import { IndustryPage } from "@/components/industry/industry-page";

export default function AutomotiveBody() {
  const industry = getIndustry("automotive")!;
  const tr = useText(industryAutomotiveCopy, industrySharedCopy);
  return (
    <IndustryPage
      industry={industry}
      related={industries.filter((item) => item.slug !== industry.slug)}
      tr={tr}
    />
  );
}
