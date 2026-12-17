"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { devsecOpsCopy } from "@/components/i18n/pages/devsec-ops";
import { platformSharedCopy } from "@/components/i18n/pages/platform-shared";
import { platformServiceDetails } from "@/components/services/platform-service-content";
import PlatformServicePage from "@/components/services/platform-service-page";

export default function DevsecOpsBody() {
  const tr = useText(devsecOpsCopy, platformSharedCopy);
  const { locale } = useLanguage();
  return <PlatformServicePage service={platformServiceDetails["devsec-ops"]} tr={tr} locale={intlLocale[locale]} />;
}
