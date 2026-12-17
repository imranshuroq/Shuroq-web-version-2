"use client";

import { useText } from "@/components/i18n/language-provider";
import { industryBfsiCopy } from "@/components/i18n/pages/industry-bfsi";
import { industrySharedCopy } from "@/components/i18n/pages/industries";
import { getIndustry, industries } from "@/components/industry/industry-data";
import { IndustryPage } from "@/components/industry/industry-page";

export default function BfsiBody() {
  const industry = getIndustry("bfsi")!;
  const tr = useText(industryBfsiCopy, industrySharedCopy);
  return (
    <IndustryPage
      industry={industry}
      related={industries.filter((item) => item.slug !== industry.slug)}
      tr={tr}
    />
  );
}
