"use client";

import { useText } from "@/components/i18n/language-provider";
import { industryTelecomCopy } from "@/components/i18n/pages/industry-telecom";
import { industrySharedCopy } from "@/components/i18n/pages/industries";
import { getIndustry, industries } from "@/components/industry/industry-data";
import { IndustryPage } from "@/components/industry/industry-page";

export default function TelecomBody() {
  const industry = getIndustry("telecom")!;
  const tr = useText(industryTelecomCopy, industrySharedCopy);
  return (
    <IndustryPage
      industry={industry}
      related={industries.filter((item) => item.slug !== industry.slug)}
      tr={tr}
    />
  );
}
