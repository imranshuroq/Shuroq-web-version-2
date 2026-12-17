"use client";

import { useText } from "@/components/i18n/language-provider";
import { industryHealthcareCopy } from "@/components/i18n/pages/industry-healthcare";
import { industrySharedCopy } from "@/components/i18n/pages/industries";
import { getIndustry, industries } from "@/components/industry/industry-data";
import { IndustryPage } from "@/components/industry/industry-page";

export default function HealthcareBody() {
  const industry = getIndustry("healthcare")!;
  const tr = useText(industryHealthcareCopy, industrySharedCopy);
  return (
    <IndustryPage
      industry={industry}
      related={industries.filter((item) => item.slug !== industry.slug)}
      tr={tr}
    />
  );
}
