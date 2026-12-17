"use client";

import { useText } from "@/components/i18n/language-provider";
import { industryFinanceCopy } from "@/components/i18n/pages/industry-finance";
import { industrySharedCopy } from "@/components/i18n/pages/industries";
import { getIndustry, industries } from "@/components/industry/industry-data";
import { IndustryPage } from "@/components/industry/industry-page";

export default function FinanceBody() {
  const industry = getIndustry("finance")!;
  const tr = useText(industryFinanceCopy, industrySharedCopy);
  return (
    <IndustryPage
      industry={industry}
      related={industries.filter((item) => item.slug !== industry.slug)}
      tr={tr}
    />
  );
}
