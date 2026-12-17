"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { sreConsultancyCopy } from "@/components/i18n/pages/sre-consultancy";
import { platformSharedCopy } from "@/components/i18n/pages/platform-shared";
import { platformServiceDetails } from "@/components/services/platform-service-content";
import PlatformServicePage from "@/components/services/platform-service-page";

export default function SreConsultancyBody() {
  const tr = useText(sreConsultancyCopy, platformSharedCopy);
  const { locale } = useLanguage();
  return <PlatformServicePage service={platformServiceDetails["sre-consultancy"]} tr={tr} locale={intlLocale[locale]} />;
}
