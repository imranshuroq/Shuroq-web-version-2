"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { observabilityConsultCopy } from "@/components/i18n/pages/observability-consult";
import { platformSharedCopy } from "@/components/i18n/pages/platform-shared";
import { platformServiceDetails } from "@/components/services/platform-service-content";
import PlatformServicePage from "@/components/services/platform-service-page";

export default function ObservabilityConsultBody() {
  const tr = useText(observabilityConsultCopy, platformSharedCopy);
  const { locale } = useLanguage();
  return <PlatformServicePage service={platformServiceDetails["observability-consult"]} tr={tr} locale={intlLocale[locale]} />;
}
