"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { platformengineeringCopy } from "@/components/i18n/pages/platformengineering";
import { platformSharedCopy } from "@/components/i18n/pages/platform-shared";
import { platformServiceDetails } from "@/components/services/platform-service-content";
import PlatformServicePage from "@/components/services/platform-service-page";

export default function PlatformengineeringBody() {
  const tr = useText(platformengineeringCopy, platformSharedCopy);
  const { locale } = useLanguage();
  return <PlatformServicePage service={platformServiceDetails["platform-engineering"]} tr={tr} locale={intlLocale[locale]} />;
}
